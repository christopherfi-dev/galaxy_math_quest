import espeakng_loader as es,ctypes as c, wave
from pathlib import Path
lib=c.CDLL(es.get_library_path())
rate=lib.espeak_Initialize(2,0,str(Path(es.get_data_path()).parent).encode(),0)
assert rate>0
lib.espeak_SetVoiceByName(b'en-gb')
@c.CFUNCTYPE(c.c_int,c.c_void_p,c.c_int,c.c_void_p)
def sound(wav,samples,events):
 if wav:out.writeframes(c.string_at(wav,samples*2))
 return 0
lib.espeak_SetSynthCallback(sound)
lib.espeak_Synth.argtypes=[c.c_char_p,c.c_size_t,c.c_uint,c.c_int,c.c_uint,c.c_uint,c.c_void_p,c.c_void_p]
for k,words in enumerate(Path('lines.txt').read_text().splitlines()):
 with wave.open(f'read{k}.wav','wb') as out:
  out.setparams((1,2,rate,0,'NONE',''))
  raw=words.encode()
  lib.espeak_Synth(raw,len(raw)+1,0,1,0,1,0,0)
  print(k,round(out.getnframes()/rate,1))
