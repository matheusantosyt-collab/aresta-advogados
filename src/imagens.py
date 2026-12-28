from PIL import Image,ImageOps,ImageEnhance
import glob
R='src/raw/'
def tex(f,n,cx=.5,cy=.5,z=1):
    im=Image.open(glob.glob(R+f)[0]).convert('L');w,h=im.size;s=min(w,h)/z
    x=(w-s)*cx;y=(h-s)*cy;im=im.crop((int(x),int(y),int(x+s),int(y+s))).resize((768,768),Image.LANCZOS)
    im=ImageEnhance.Contrast(ImageOps.autocontrast(im,cutoff=1)).enhance(1.15).convert('RGB')
    for d in ('src/tex','site/img'):
        if d=='src/tex' or n not in('topo','cidade'): im.save(f'{d}/{n}.jpg',quality=80)
    return im
t=[tex('tribunal*','litigios',.6,.5),tex('legal*','contratos',.42,.6,1.15),tex('boaviagem*','imoveis',.35,.5),tex('casario*','familia',.15,.5),tex('free*','topo'),tex('orla*','cidade',.4,.5)]
for f,n,r in (('rio*','rio',(4,3)),('orla*','orla',(4,3)),('free*','espiral',(1,1))):
    im=ImageOps.fit(ImageOps.autocontrast(Image.open(glob.glob(R+f)[0]).convert('L'),cutoff=1),(1024,1024*r[1]//r[0]),Image.LANCZOS);im.convert('RGB').save(f'site/img/{n}.jpg',quality=82)
s=Image.new('RGB',(1200,200))
for i,x in enumerate(t): s.paste(x.resize((198,198)),(i*200,0))
s.save('M:/ClaudeCode/temp/claude/s/611460840209/scratchpad/tex.jpg')
