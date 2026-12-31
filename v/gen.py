import torch,soundfile as sf,os,sys
from omnivoice import OmniVoice
m=OmniVoice.from_pretrained("k2-fsa/OmniVoice",device_map="cpu",dtype=torch.float32)
R="Cuba has a serious argument. It says it signed that lease with foreign troops on its soil, and that a deal made under pressure isn't a real deal."
k=int(sys.argv[1]);os.makedirs("out",exist_ok=True)
for i,t in enumerate(open("v/lines.txt").read().strip().split("\n")):
    torch.manual_seed(100*k+i)
    a=m.generate(text=t,language="German",ref_audio="v/ref.wav",ref_text=R,num_step=32)
    sf.write(f"out/{i:02d}_{k}.wav",a[0],24000);print(i,len(a[0])/24000,flush=True)
