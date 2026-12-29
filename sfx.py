"""Layer CC0 packs under the picture: S=[(time,'file-name-without-extension',gain,pan,max_seconds)..]; render(S,seconds,'fx.wav')"""
import numpy as np,subprocess,glob,os,wave
WORK=os.environ.get('MAPWORK','.');SR=48000
IDX={os.path.basename(p).rsplit('.',1)[0]:p for e in('mp3','wav','ogg') for p in glob.glob(f'{WORK}/data/sfx/**/*.{e}',recursive=True)}
def load(n):
    r=subprocess.run(['ffmpeg','-v','error','-i',IDX[n],'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout;x=np.frombuffer(r,np.float32).astype(float);k=2400;e=np.sqrt(np.convolve(x*x,np.ones(k)/k,'same'));x=x*.2/max(e.max(),1e-6);a=np.abs(x);return np.clip(x,-1.2,1.2),int(np.argmax(a>.2*a.max()))
def render(S,dur,out):
    N=int(dur*SR);fx=np.zeros((N,2));miss=[]
    for t,n,g,*r in S:
        if n not in IDX:miss.append(n);continue
        p=r[0] if r else 0;d=r[1] if len(r)>1 else None;x,on=load(n);on=max(0,on-120)
        if d:x=x[:on+int(d*SR)].copy();f=min(int(.12*SR),len(x)//3);x[-f:]*=np.linspace(1,0,f)
        i=int(t*SR)-on
        if i<0:x=x[-i:];i=0
        x=x[:max(0,N-i)];fx[i:i+len(x),0]+=x*g*(1-max(p,0)*.6);fx[i:i+len(x),1]+=x*g*(1+min(p,0)*.6)
    fx/=max(1,np.abs(fx).max());w=wave.open(out,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((fx*32767).astype('<i2').tobytes());print(len(S)-len(miss),'cues','missing:',miss)
