import sys, wave, numpy as np
from transformers import pipeline
asr=pipeline("automatic-speech-recognition", model="openai/whisper-large-v3", device="cpu")
for f in sys.argv[1:]:
    w=wave.open(f); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    sr=w.getframerate(); a=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32)
    print(f, asr({"raw":a,"sampling_rate":16000}, generate_kwargs={"language":"urdu","task":"transcribe"})["text"])
