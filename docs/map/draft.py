import json,math,random
from PIL import Image,ImageDraw
import numpy as np
S=1700;r=math.radians
def raw(l,p):
    k=math.sqrt(2/(1+math.cos(p)*math.cos(l)));return k*math.cos(p)*math.sin(l),k*math.sin(p)
def rot(lon,lat): # centre on 138.5 / 35.7
    l=r(lon-138.5);p=r(lat);g=r(-35.7);x=math.cos(l)*math.cos(p);y=math.sin(l)*math.cos(p);z=math.sin(p);k=z*math.cos(g)+x*math.sin(g)
    return math.atan2(y,x*math.cos(g)-z*math.sin(g)),math.asin(k)
cx,cy=raw(r(138.5),r(35.7))
def proj(lon,lat):
    a,b=raw(*rot(lon,lat));return 2500+S*(a-cx),-1930-S*(b-cy)
P=json.load(open('p.json'));Z=8;X0,Y0=185,10;W,H=415,470
def layer(x0,y0,w,h):
    im=Image.new('L',(w*Z,h*Z),0);d=ImageDraw.Draw(im)
    for q in P:
        for poly in q['m']:
            o=poly[0]
            d.polygon([((x-x0)*Z,(y-y0)*Z) for x,y in o],fill=q['id'])
    return np.array(im)
M=layer(X0,Y0,W,H);O=layer(20,545,160,85) # mainland, Okinawa
def cells(A,c):
    n=int(c*Z*1000)/1000;out={}
    for j in range(int(A.shape[0]/n)):
        for i in range(int(A.shape[1]/n)):
            b=A[int(j*n):int((j+1)*n),int(i*n):int((i+1)*n)];l=b[b>0]
            if l.size:out[(i,j)]=(l.size/b.size,int(np.bincount(l).argmax()))
    return out
best=None
for c in np.arange(4.9,5.5,.02):
    a=[(v[0],0,k,v[1]) for k,v in cells(M,c).items() if v[1]!=47 and k[0]*c<396]+[(v[0]*1.6,1,k,v[1]) for k,v in cells(O,c).items() if v[1]==47]
    a.sort(reverse=True);d=abs(a[999][0]-.5)
    if best is None or d<best[0]:best=(d,c,a[:1000],a[999][0])
_,c,L,cov=best;print('tile',round(c*6371/S,1),'km, smallest cover',round(cov,2),'tiles',len(L))
G={}
xs=[k[0] for v,o,k,p in L if not o];ys=[k[1] for v,o,k,p in L if not o];ox,oy=min(xs),min(ys);GW,GH=max(xs)-ox+1,max(ys)-oy+1
kx=[k[0] for v,o,k,p in L if o];ky=[k[1] for v,o,k,p in L if o];IX,IY=3,4
for v,o,k,p in L:G[(k[0]-ox+2,k[1]-oy+2) if not o else (k[0]-min(kx)+IX,k[1]-min(ky)+IY)]=p
GW+=4;GH+=4;assert len(G)==1000;print('grid',GW,GH,'okinawa',len(kx))
n={};[n.__setitem__(p,n.get(p,0)+1) for p in G.values()];print('prefectures',len(n),'smallest',sorted(n.items(),key=lambda x:x[1])[:6],'Tokyo',n.get(13),'Kyoto',n.get(26))
def at(lon,lat):
    x,y=proj(lon,lat);t=(int((x-X0)/c)-ox+2,int((y-Y0)/c)-oy+2)
    if t in G:return t
    return min(G,key=lambda g:(g[0]-t[0])**2+(g[1]-t[1])**2)
CITY=dict(Sapporo=(141.35,43.06),Asahikawa=(142.37,43.77),Hakodate=(140.73,41.77),Aomori=(140.74,40.82),Morioka=(141.15,39.7),Akita=(140.1,39.72),Sendai=(140.87,38.27),Niigata=(139.04,37.92),Fukushima=(140.47,37.76),Utsunomiya=(139.88,36.56),Saitama=(139.6,35.95),Tokyo=(139.75,35.68),Yokohama=(139.6,35.42),Chiba=(140.15,35.6),Nagano=(138.19,36.65),Kanazawa=(136.65,36.56),Shizuoka=(138.38,34.98),Nagoya=(136.9,35.17),Kyoto=(135.76,35.02),Osaka=(135.5,34.69),Kobe=(135.19,34.69),Okayama=(133.93,34.66),Hiroshima=(132.46,34.39),Matsue=(133.05,35.47),Takamatsu=(134.04,34.3),Matsuyama=(132.77,33.84),Kochi=(133.53,33.56),Fukuoka=(130.4,33.59),Nagasaki=(129.87,32.75),Kumamoto=(130.7,32.8),Oita=(131.6,33.24),Miyazaki=(131.42,31.91),Kagoshima=(130.55,31.6))
RID=[[(142.9,43.9),(142.85,43.3),(142.7,42.6)],[(140.85,40.6),(140.85,39.7),(140.7,38.9),(140.3,37.9),(139.7,37.1),(138.9,36.8)],[(137.7,36.8),(137.65,36.2),(137.8,35.7)],[(138.25,35.9),(138.2,35.4)],[(136.8,36.2),(136.6,35.9)],[(135.9,34.3),(135.8,33.95)],[(134.3,35.25),(133.4,35.1),(132.4,34.75),(131.8,34.4)],[(134.1,33.85),(133.2,33.75)],[(131.1,32.9),(131.1,32.4),(130.9,32.0)],[(138.73,35.36),(138.73,35.36)]]
RAIL=[[(140.65,41.9),'Aomori','Morioka','Sendai','Fukushima','Utsunomiya','Saitama','Tokyo','Yokohama',(139.1,35.2),'Shizuoka',(137.4,34.77),'Nagoya',(136.3,35.3),'Kyoto','Osaka','Kobe','Okayama','Hiroshima',(131.4,34.1),(130.9,33.9),'Fukuoka','Kumamoto','Kagoshima'],['Saitama',(139.0,36.4),'Niigata'],[(139.0,36.4),'Nagano',(137.2,36.7),'Kanazawa']]
ll=lambda q:CITY[q] if isinstance(q,str) else q
def line(a):
    o=[]
    for u,v in zip(a,a[1:]):
        u,v=ll(u),ll(v)
        for s in range(41):
            x,y=proj(u[0]+(v[0]-u[0])*s/40,u[1]+(v[1]-u[1])*s/40);o.append(((x-X0)/c-ox+2,(y-Y0)/c-oy+2))
    return o
random.seed(7);K={}
mt=set()
for a in RID:
    for x,y in line(a):
        t=(int(x),int(y))
        if t in G:mt.add(t)
ct={at(*v):k for k,v in CITY.items()}
big={'Tokyo','Osaka','Nagoya'}
for k in big:
    t=at(*CITY[k])
    for d in((1,0),(-1,0),(0,1),(0,-1)) if k=='Tokyo' else((1,0),(0,1)):
        q=(t[0]+d[0],t[1]+d[1]);
        if q in G:ct.setdefault(q,'')
for t in G:
    sea=sum((t[0]+a,t[1]+b) not in G for a,b in((1,0),(-1,0),(0,1),(0,-1)))
    near=any((t[0]+a,t[1]+b) in mt for a in(-1,0,1) for b in(-1,0,1))
    K[t]='city' if t in ct else 'mount' if t in mt else 'wood' if near or (math.sin(t[0]*.9+1.3*math.sin(t[1]*.55))+math.cos(t[1]*.8+t[0]*.3)+random.random()*1.2)>.75 else 'field' if sea<2 or random.random()<.5 else 'coast'
cnt={};[cnt.__setitem__(v,cnt.get(v,0)+1) for v in K.values()];print(cnt)
# ---- pixel tiles
T=16;im=Image.new('RGB',(GW*T,GH*T),'#14070c');d=ImageDraw.Draw(im)
for y in range(GH):
    for x in range(GW):
        if (x,y) not in G and random.random()<.16:
            a,b=x*T+random.randrange(9),y*T+random.randrange(13);d.line([a,b,a+5,b],fill='#30101b');d.line([a+2,b+1,a+4,b+1],fill='#240c15')
def px(x,y,w,h,f):d.rectangle([x,y,x+w-1,y+h-1],fill=f)
base={'field':'#6b3b3f','wood':'#24313a','mount':'#3b2c40','coast':'#96675c','city':'#3a1a26'}
for (x,y),k in sorted(K.items(),key=lambda q:(q[0][1],q[0][0])):
    X,Y=x*T,y*T;px(X,Y,T,T,base[k])
    e=lambda a,b:(x+a,y+b) not in G
    if k=='field':
        for i in range(3):px(X+random.randrange(13),Y+random.randrange(14),3,1,random.choice(['#814a49','#945a50','#552c33']))
    if k=='wood':
        for a,b in((2,3),(9,1),(6,8),(12,9),(1,11)):
            px(X+a+1,Y+b,2,1,'#5d8a86');px(X+a,Y+b+1,4,2,'#3d6468');px(X+a-1,Y+b+3,5,1,'#2c4b52');px(X+a+1,Y+b+4,1,1,'#10181d')
    if k=='mount':
        for i in range(8):px(X+8-i-1,Y+3+i+1,2*i+2,1,'#7a5560' if i>2 else '#f2dfd8');
        for i in range(8):px(X+8,Y+4+i,i+1,1,'#543640' if i>2 else '#c9a8a6')
        px(X+1,Y+12,14,1,'#26141c')
    if k=='coast':
        for i in range(4):px(X+random.randrange(13),Y+random.randrange(14),2,1,'#b5856f')
    if k=='city':
        for a,h in((1,8),(5,12),(9,7),(12,10)):
            px(X+a,Y+15-h,3,h,'#14080e')
            for b in range(Y+16-h,Y+14,3):
                if random.random()<.75:px(X+a+1,b,1,1,random.choice(['#ffd36b','#ffb04a','#ff6a5a']))
    for a,b,r4 in((0,1,(X,Y+T-2,T,2)),(0,-1,(X,Y,T,1)),(1,0,(X+T-1,Y,1,T)),(-1,0,(X,Y,1,T))):
        if e(a,b):px(*r4,'#1d0a11' if b==1 else '#c77b78' if b==-1 else '#8a4a50')
    if e(0,1) and y+1<GH:px(X,Y+T,T,3,'#3a1420')
for a in RAIL:
    last=None
    for i,(x,y) in enumerate(line(a)):
        q=(round(x*8),round(y*8))
        if q!=last and (q[0]+q[1])%3<2:px(q[0]*2,q[1]*2,2,2,'#e9d4cf')
        last=q
import sys
mark={} if 1 else {'Jujutsu High Tokyo':((139.2,35.75),'#ff3b4e'),'Jujutsu High Kyoto':((135.72,35.1),'#ff3b4e'),'Sendai':(CITY['Sendai'],'#ffd36b'),'Shibuya':((139.7,35.66),'#ffd36b'),'Sakurajima':((130.66,31.58),'#b07bff')}
for k,(p,col) in mark.items():
    t=at(*p);X,Y=t[0]*T+4,t[1]*T-9;px(X,Y,9,9,'#14070c');px(X+1,Y+1,7,7,col);px(X+3,Y+3,3,3,'#fff3ee');px(X+3,Y+9,3,2,'#14070c')
    print(k,t)
a,b,w,h=IX-1,IY-1,max(kx)-min(kx)+3,max(ky)-min(ky)+3;d.rectangle([a*T,b*T,(a+w)*T,(b+h)*T],outline='#9c545a')
im.save('japan-1000.png');im.resize((im.width*2,im.height*2),0).save('japan-1000@2x.png')
code={'field':'f','wood':'w','mount':'m','coast':'c','city':'C'}
open('map-draft.txt','w').write('\n'.join(''.join(code[K[(x,y)]] if (x,y) in G else '.' for x in range(GW)) for y in range(GH))+'\n')
print(im.size)

CL={'Gojō':('#6fb7ff',[26],0),'Zenin':('#e0263a',[26],1),'Kamo':('#ff8a5a',[25],0),'Fushiguro':('#8f8cff',[11],0),'Kugisaki':('#ffb04a',[3],0),'Okkotsu':('#f0a8d8',[4],0),'Inumaki':('#c9d05a',[30],0),'Mizuchi':('#35c6c0',[18],0),'Kurogane':('#b9c0cc',[32],0)}
T2={};ky_=sorted([t for t in G if G[t]==26],key=lambda t:t[1]);
for k,(col,ids,half) in CL.items():
    L2=[t for t in G if G[t] in ids]
    if 26 in ids:L2=ky_[:len(ky_)//2] if not half else ky_[len(ky_)//2:]
    if k=='Kugisaki':L2=sorted(L2,key=lambda t:-t[1])[:24]
    T2[k]=[col,L2]
json.dump({'terr':T2,'land':[list(t) for t in G],'w':GW,'h':GH,'pos':{k:at(*v) for k,v in CITY.items()}},open('o.json','w'))
