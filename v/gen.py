import torch,soundfile as sf,os,sys,time
from omnivoice import OmniVoice
torch.set_num_threads(4)
m=OmniVoice.from_pretrained("k2-fsa/OmniVoice",device_map="cpu",dtype=torch.float32)
R="Cuba has a serious argument. It says it signed that lease with foreign troops on its soil, and that a deal made under pressure isn't a real deal."
j=int(sys.argv[1]);J=int(sys.argv[2]);os.makedirs("out",exist_ok=True);L=open("v/lines.txt").read().strip().split("\n")
for k in (1,2):
    for i in range(j,len(L),J):
        torch.manual_seed(1000*k+i);a=time.time()
        x=m.generate(text=L[i],language="German",ref_audio="v/ref.wav",ref_text=R,num_step=24)
        sf.write(f"out/{i:03d}_{k}.flac",x[0],24000);print(k,i,round(len(x[0])/24000,2),round(time.time()-a,1),flush=True)
