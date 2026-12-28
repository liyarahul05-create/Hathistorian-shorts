"""Render one slice of the film: python chunk.py INDEX COUNT HEIGHT SHOTS"""
import sys,base64,subprocess,time,shutil
from playwright.sync_api import sync_playwright as P
i,n,h,s=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4];F=24
subprocess.Popen([sys.executable,'-m','http.server','8123'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
with P() as p:
    b=p.chromium.launch(executable_path=shutil.which('google-chrome'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    g=b.new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('ERR',str(e)[:900]));t0=time.time()
    g.goto('http://localhost:8123/font.html')
    assert g.evaluate("async()=>{for(let i=0;i<40;i++){const q=document.createElement('canvas').getContext('2d');q.font='100px Anton';const a=q.measureText('HOUSE GYM').width;q.font='100px serif';if(Math.abs(a-q.measureText('HOUSE GYM').width)>5)return true;await new Promise(r=>setTimeout(r,250))}return false}"),'font missing'
    g.goto(f'http://localhost:8123/index.html?s={s}&h={h}',wait_until='commit');g.wait_for_function('window.ready',timeout=600000);print('load',round(time.time()-t0),flush=True)
    N=round(g.evaluate('cuts[cuts.length-1][1]')*F-.4);a,z=N*i//n,N*(i+1)//n
    e=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(F),'-c:v','mjpeg','-i','-','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','20','-preset','medium','-g','48','-maxrate','10M','-bufsize','20M','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-video_track_timescale','12288','chunk.mp4'],stdin=subprocess.PIPE)
    for f in range(a,z):
        e.stdin.write(base64.b64decode(g.evaluate(f'grab({f/F+1e-4})')))
        if (f-a)%20==0:print(f-a,'/',z-a,round(time.time()-t0),flush=True)
    e.stdin.close();assert e.wait()==0;assert not g.evaluate("document.querySelector('canvas').getContext('2d')?.isContextLost?.()??false");print('frames',a,z,'sec',round(time.time()-t0))
