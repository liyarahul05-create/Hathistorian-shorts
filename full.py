from lib import *
TL=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/timeline.json'));SC=TL['scenes'];DUR=TL['end']
def scene(i,t):
    s=SC[i];d=s['t1']-s['t0'];u=max(0,t-s['t0']);k=K();sp=s['spec'];Z.QM=i<60
    if sp.startswith('q'):getattr(Z,'s'+sp[1:])(k,u,d)
    elif sp.startswith('chap '):f_chap(k,u,d,sp[5:].split(';',1),i)
    else:a,_,r=sp.partition(' ');FN[a](k,u,d,r.split(';'),i)
    k.sf.flush();return k.b[...,:3]
import bisect;T0=[s['t0'] for s in SC]
def frame(t):
    i=max(0,bisect.bisect_right(T0,t+1e-6)-1);im=scene(i,t);u=t-T0[i]
    if i and u<.34 and (i%3==0 or SC[i]['spec'].startswith('chap') or SC[i-1]['spec'].startswith('chap')):im=torn(scene(i-1,T0[i]-1e-3),im,ss(u,0,.34),i,.2 if i%2 else -.2)
    elif i and u<.13:q=1+.12*(1-u/.13)**2;im=cv2.warpAffine(im,np.float32([[q,0,W/2*(1-q)],[0,q,H/2*(1-q)]]),(W,H))
    o=fin(im,t);f=ss(t,0,.25)*(1-ss(t,DUR-.6,DUR));return cv2.convertScaleAbs(o,alpha=f) if f<1 else o
if __name__=='__main__':
    if sys.argv[1]=='s':
        os.makedirs('st',exist_ok=True)
        for q in sys.argv[2:]:i,z=q.split(':');i=int(i);cv2.imwrite(f'st/{i:03d}_{z}.jpg',frame(T0[i]+float(z)*(SC[i]['t1']-T0[i])),[1,90])
    else:
        a,b,o=int(sys.argv[2]),min(int(sys.argv[3]),int(round(DUR*FPS))),sys.argv[4];p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -vf format=yuv420p -c:v libx264 -preset fast -crf 19 -g 120 -threads 1 -video_track_timescale 60000 {o}.tmp.mp4'.split(),stdin=subprocess.PIPE)
        for n in range(a,b):p.stdin.write(np.ascontiguousarray(frame(n/FPS)).tobytes())
        p.stdin.close();p.wait()==0 and os.rename(o+'.tmp.mp4',o)
