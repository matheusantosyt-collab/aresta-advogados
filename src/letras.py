import json
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.basePen import BasePen
f=instantiateVariableFont(TTFont('site/fonts/hanken.woff2'),{'wght':800})
gs,cm=f.getGlyphSet(),f.getBestCmap();G={}
class P(BasePen):
    def __init__(s,g): super().__init__(g);s.o=[]
    def _moveTo(s,p): s.o+=['m',*map(round,p)]
    def _lineTo(s,p): s.o+=['l',*map(round,p)]
    def _qCurveToOne(s,c,p): s.o+=['q',*map(round,p),*map(round,c)]
    def _curveToOne(s,a,b,p): s.o+=['b',*map(round,p),*map(round,a),*map(round,b)]
for c in 'ROMILD':
    p=P(gs);gs[cm[ord(c)]].draw(p);G[c]={'ha':gs[cm[ord(c)]].width,'o':' '.join(map(str,p.o))}
cap=f['OS/2'].sCapHeight
json.dump({'glyphs':G,'familyName':'Hanken Grotesk','ascender':cap,'descender':0,'underlinePosition':0,'underlineThickness':0,'boundingBox':{'yMin':0,'yMax':cap,'xMin':0,'xMax':1000},'resolution':cap},open('src/letras.json','w'))
print(cap,{k:v['ha'] for k,v in G.items()})
