import json,math,random
from shapely.geometry import Polygon,Point,LineString
from shapely.ops import unary_union
exec(open('draft.py').read().split("P=json.load")[0])
J=json.load(open('jp.json'))
def d(rs):
    o=[]
    for r in rs:
        a=[];px=py=0
        for x,y in r:
            x,y=round(x*10),round(y*10)
            if a and x==px and y==py:continue
            a+=[x-px,y-py];px,py=x,y
        if len(a)>5:o.append(a)
    return o
CITY=[(141.35,43.06),(142.37,43.77),(144.38,42.98),(143.2,42.92),(140.73,41.77),(140.74,40.82),(141.15,39.7),(140.1,39.72),(140.87,38.27),(140.34,38.24),(140.47,37.76),(139.04,37.92),(138.19,36.65),(137.21,36.7),(136.65,36.56),(136.22,36.06),(138.38,34.98),(137.72,34.71),(136.9,35.17),(136.76,35.42),(139.07,36.39),(139.88,36.56),(140.47,36.37),(139.65,35.86),(140.12,35.61),(139.64,35.44),(139.75,35.69),(139.7,35.66),(139.69,35.69),(139.70,35.73),(139.77,35.71),(139.80,35.78),(139.87,35.71),(139.73,35.56),(139.64,35.66),(139.57,35.7),(139.41,35.7),(135.76,35.01),(135.76,34.93),(135.5,34.69),(135.47,34.57),(135.19,34.69),(134.69,34.82),(135.83,34.68),(135.17,34.23),(133.93,34.66),(132.46,34.39),(133.05,35.47),(134.23,35.5),(131.47,34.18),(134.04,34.34),(134.55,34.07),(132.77,33.84),(133.53,33.56),(130.88,33.88),(130.4,33.59),(130.3,33.26),(129.87,32.75),(130.7,32.8),(131.6,33.24),(131.42,31.91),(130.55,31.6)]
RID=[[(142.9,43.9),(142.85,43.3),(142.7,42.6)],[(140.85,40.6),(140.85,39.7),(140.7,38.9),(140.3,37.9),(139.7,37.1),(138.9,36.8)],[(137.7,36.8),(137.65,36.2),(137.8,35.7)],[(138.25,35.9),(138.2,35.4)],[(136.8,36.2),(136.6,35.9)],[(135.9,34.3),(135.8,33.95)],[(134.3,35.25),(133.4,35.1),(132.4,34.75),(131.8,34.4)],[(134.1,33.85),(133.2,33.75)],[(131.1,32.9),(131.1,32.4),(130.9,32.0)],[(138.9,35.95),(139.05,35.85)]]
P=[unary_union([Polygon(r) for r in t['g']]) for t in J['tiles']]
land=unary_union([p.buffer(.06) for p in P]);coast=land.boundary
R=[LineString([proj(*q) for q in l]) for l in RID];fuji=Point(proj(138.73,35.36))
ter=[]
cs=set()
for q in CITY:
    z=Point(proj(*q));cs.add(min(range(1000),key=lambda i:P[i].distance(z)))
fj=min(range(1000),key=lambda i:P[i].distance(fuji));rng=random.Random(4)
for i,p in enumerate(P):
    c=p.centroid
    ter.append('c' if i in cs else 'm' if i==fj or any(l.distance(c)<4.2 for l in R) else 's' if p.distance(coast)<.3 and rng.random()<.6 else 'w' if any(l.distance(c)<11 for l in R) or math.sin(c.x*.21)+math.cos(c.y*.19+c.x*.07)>.25 else 'f')
t=''.join(ter);print({k:t.count(k) for k in 'cmswf'})
out='/* Blood Domain: Japan in 1,000 tiles. Made by docs/map/make.py and pack.py. Corners in tenths, as differences. Outline: jpn-atlas (BSD-3-Clause, Dan Henri), from the Global Map Japan of the Geospatial Information Authority of Japan */\nwindow.BD.JAPAN={ter:"'+t+'",\ntiles:'+json.dumps([[q['p'],d(q['g'])] for q in J['tiles']],separators=(',',':')).replace('],[[','],[[')+',\npref:'+json.dumps({k:d(v) for k,v in J['pref'].items()},separators=(',',':'))+',\nreg:'+json.dumps({k:d(v) for k,v in J['reg'].items()},separators=(',',':'))+'};\n'
open('/home/user/blood-domain/js/japan.js','w').write(out);import gzip;print(len(out)//1024,'KB, packed',len(gzip.compress(out.encode()))//1024,'KB')
