import re
def load(p='script.txt'):
    S=[]
    for l in open(p):
        l=l.rstrip()
        if not l:continue
        if l[0]=='@':
            a=l[1:].split(' ',2);S.append(dict(id=a[0],kind=a[1],arg=a[2] if len(a)>2 else '',lines=[]));continue
        w,t=l.split(': ',1);tags=[];
        while True:
            m=re.search(r'\s(\*[^*]+|[+<>!^#~][\w.%]+)$',t)
            if not m:break
            tags.insert(0,m[1]);t=t[:m.start()]
        S[-1]['lines'].append(dict(id=f"{S[-1]['id']}_{len(S[-1]['lines']):02d}",who=w,text=t,tags=tags))
    return S
if __name__=='__main__':
    S=load();n=[l for s in S for l in s['lines']];print(len(S),len(n),sum(len(l['text'].split()) for l in n));print({l['who'] for l in n});print([ (l['text'],l['tags']) for l in n if l['tags']][:60])
