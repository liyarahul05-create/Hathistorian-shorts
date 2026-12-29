# decodes every part in order and writes raw frames; two short shots come from patch/
import subprocess,sys
c=[int(x) for x in open('cuts.txt')];S=1920*1080*3//2;P={37842:37974,41837:42012};out=sys.stdout.buffer
D=lambda f:subprocess.Popen(['ffmpeg','-v','error','-i',f,'-f','rawvideo','-pix_fmt','yuv420p','-'],stdout=subprocess.PIPE,bufsize=S*4)
n=0;pp=None
for i in range(60):
    d=D(f'parts/chunk-{i}/chunk.mp4')
    while True:
        b=d.stdout.read(S)
        if len(b)<S: break
        if n in P: pp=D(f'patch/{n}.mp4');pe=P[n]
        if pp:
            q=pp.stdout.read(S);assert len(q)==S;b=q
            if n+1==pe: pp=None
        out.write(b);n+=1
    assert n==c[i+1],(i,n,c[i+1])
assert n==61602,n
print('frames',n,file=sys.stderr)
