# Cuts Japan into exactly 1,000 tiles along the real prefecture borders -> jp.json
# Needs: pip install shapely scipy numpy, and ps.json: the prefectures of the npm package jpn-atlas (BSD-3-Clause), simplified with topojson-simplify:
#   J=presimplify(J); J=simplify(J,.55); J=filter(J,filterWeight(J,4)); ps.json=[{id,g:geometry}] from feature(J,J.objects.prefectures)
import json,math,random
import numpy as np
from shapely.geometry import shape,Point,Polygon,MultiPolygon,box
from shapely.ops import unary_union
from shapely import affinity
from scipy.spatial import Voronoi
S=1700;r=math.radians
def raw(l,p):
    k=math.sqrt(2/(1+math.cos(p)*math.cos(l)));return k*math.cos(p)*math.sin(l),k*math.sin(p)
def rot(lon,lat): # centre on 138.5 / 35.7
    l=r(lon-138.5);p=r(lat);g=r(-35.7);x=math.cos(l)*math.cos(p);y=math.sin(l)*math.cos(p);z=math.sin(p);k=z*math.cos(g)+x*math.sin(g)
    return math.atan2(y,x*math.cos(g)-z*math.sin(g)),math.asin(k)
cx,cy=raw(r(138.5),r(35.7))
def proj(lon,lat):
    a,b=raw(*rot(lon,lat));return 2500+S*(a-cx),-1930-S*(b-cy)
F=json.load(open('ps.json'));pre={}
for f in F:
    g=shape(f['g']).buffer(0);ps=[p for p in (g.geoms if g.geom_type=='MultiPolygon' else [g]) if p.area>9 and (f['id']==47 or p.bounds[3]<470) and p.bounds[2]<600]
    pre[f['id']]=[Polygon(p.exterior) for p in sorted(ps,key=lambda p:-p.area)]
# the islands in the south come closer, into a frame
pre[47]=[affinity.scale(affinity.translate(p,0 if p.bounds[0]>120 else 42 if p.bounds[0]>60 else 66,0 if p.bounds[0]>120 else -14 if p.bounds[0]>60 else -20),1.5,1.5,origin=(0,0)) for p in pre[47]]
b=unary_union(pre[47]).bounds;pre[47]=[affinity.translate(p,250-b[0],70-b[1]) for p in pre[47]]
A={i:sum(p.area for p in v) for i,v in pre.items()}
want={13:44,26:30,27:16,14:16,4:26,46:30,11:20,12:20} # where the story happens the tiles are smaller
rest=1000-sum(want.values());ot={i:a for i,a in A.items() if i not in want};S0=sum(ot.values());q={i:max(6,a/S0*rest) for i,a in ot.items()}
k=(rest-sum(6 for v in q.values() if v==6))/sum(v for v in q.values() if v!=6);q={i:v if v==6 else v*k for i,v in q.items()}
n={i:int(v) for i,v in q.items()}
for i,_ in sorted(((i,q[i]-n[i]) for i in q),key=lambda x:-x[1])[:rest-sum(n.values())]:n[i]+=1
n.update(want);assert sum(n.values())==1000
rng=random.Random(11);tiles=[]
def split(poly,m):
    if m<=1:return [poly]
    x0,y0,x1,y1=poly.bounds;P=[]
    while len(P)<m:
        best=None;bd=-1
        for _ in range(12):
            p=(rng.uniform(x0,x1),rng.uniform(y0,y1))
            if not poly.contains(Point(p)):continue
            d=min(((p[0]-a)**2+(p[1]-b)**2 for a,b in P),default=1)
            if d>bd:bd=d;best=p
        if best:P.append(best)
    w=(x1-x0+y1-y0)*3;far=[(x0-w,y0-w),(x1+w,y0-w),(x1+w,y1+w),(x0-w,y1+w)]
    for it in range(4):
        V=Voronoi(np.array(P+far));C=[]
        for i in range(m):
            c=Polygon(V.vertices[V.regions[V.point_region[i]]]).intersection(poly);C.append(c)
        if it<3:
            N=[]
            for i,c in enumerate(C):
                z=c.centroid;N.append(((P[i][0]+z.x*2)/3,(P[i][1]+z.y*2)/3) if c.area and poly.contains(Point((P[i][0]+z.x*2)/3,(P[i][1]+z.y*2)/3)) else P[i])
            P=N
    return C
for i,v in pre.items():
    m=n[i];v=v[:max(1,m-2)];a=sum(p.area for p in v);al=[max(1,round(m*p.area/a)) for p in v]
    while sum(al)!=m:
        j=max(range(len(al)),key=lambda j:al[j]) ;al[j]+=1 if sum(al)<m else -1
    for p,c in zip(v,al):
        for t in split(p,c):tiles.append((i,t))
assert len(tiles)==1000;print('tiles',len(tiles),'Tokyo',n[13],'average km2',round(sum(t.area for _,t in tiles)*14.04/1000))
REG=dict(hokkaido=[1],tohoku=list(range(2,8)),kanto=list(range(8,15)),chubu=list(range(15,24)),kansai=list(range(24,31)),chugoku=list(range(31,36)),shikoku=list(range(36,40)),kyushu=list(range(40,48)))
def rings(g):
    o=[]
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.geom_type=='Polygon' and p.area>.02:o.append([[round(x,1),round(y,1)] for x,y in p.exterior.coords][:-1])
    return o
pu={i:unary_union([t for j,t in tiles if j==i]).buffer(.02) for i in pre}
out={'tiles':[],'pref':{i:rings(g) for i,g in pu.items()},'reg':{k:rings(unary_union([pu[i] for i in v]).buffer(.05)) for k,v in REG.items()}}
for i,t in tiles:
    c=t.representative_point() ;out['tiles'].append({'p':i,'r':next(k for k,v in REG.items() if i in v),'c':[round(c.x,1),round(c.y,1)],'a':round(t.area,2),'g':rings(t)})
def near(lon,lat):
    x,y=proj(lon,lat);return min(range(1000),key=lambda j:tiles[j][1].distance(Point(x,y)))
PL=dict(tokyo=(139.75,35.69),shibuya=(139.70,35.66),school=(139.15,35.78),shinjuku=(139.69,35.70),kschool=(135.72,35.09),sendai=(140.87,38.27),sakura=(130.66,31.58),osaka=(135.5,34.69),nagoya=(136.9,35.17),sapporo=(141.35,43.06),fukuoka=(130.4,33.59),hiroshima=(132.46,34.39),kawasaki=(139.6,35.57),saitama=(139.3,35.95),niigata=(139.04,37.92),morioka=(141.3,39.55),nagano=(138.19,36.65),kanazawa=(136.65,36.56),kochi=(133.53,33.56),fuji=(138.73,35.36),
 z=(135.1,35.3),g=(135.72,35.12),k=(135.95,34.45),f=(139.35,35.98),ku=(141.3,39.3),o=(140.75,38.5),i=(135.5,33.95),m=(136.35,35.95),ko=(132.9,35.25))
out['pl']={k:near(*v) for k,v in PL.items()}
json.dump(out,open('jp.json','w'),separators=(',',':'));import os;print(os.path.getsize('jp.json')//1024,'KB')
