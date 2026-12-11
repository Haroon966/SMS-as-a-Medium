import sys, torch, wave, numpy as np
from transformers import VitsModel, AutoTokenizer
m="facebook/mms-tts-urd-script_arabic"
tok=AutoTokenizer.from_pretrained(m); model=VitsModel.from_pretrained(m)
model.speaking_rate=float(sys.argv[2]) if len(sys.argv)>2 else 1.0
sr=model.config.sampling_rate
vocab=set(tok.get_vocab())
for i,line in enumerate(open(sys.argv[1]).read().strip().split("\n"),1):
    missing={c for c in line if c not in vocab and c not in " ،"}
    parts=[p.strip() for p in line.split("،") if p.strip()]
    segs=[]
    for p in parts:
        torch.manual_seed(7)
        with torch.no_grad(): segs.append(model(**tok(p,return_tensors="pt")).waveform[0].numpy())
        segs.append(np.zeros(int(sr*0.16),dtype=np.float32))
    out=np.concatenate(segs[:-1])
    out=out/np.abs(out).max()*0.9
    f=wave.open(f"vo{i}.wav","wb");f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr)
    f.writeframes((out*32767).astype(np.int16).tobytes());f.close()
    print(i, round(len(out)/sr,2),"s", "missing:",missing or "-")
