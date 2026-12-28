/* Tự điền tên: đọc thô chữ viết tay rồi ghép với danh sách lớp. Chạy hoàn toàn trong điện thoại. */
const TEN=(()=>{
  const plain=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/[^a-z]/g,'');
  // tách nét chữ khỏi nền, bỏ hàng chấm in sẵn, bỏ vụn; trả về các biến thể {ảnh}
  function prep(im){
    const W=1400,H=Math.round(im.naturalHeight*W/im.naturalWidth),c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d',{willReadFrequently:true}); x.imageSmoothingQuality='high'; x.drawImage(im,0,0,W,H);
    const d=x.getImageData(0,0,W,H).data,n=W*H,g=new Float32Array(n); for(let i=0;i<n;i++) g[i]=(d[i*4]*77+d[i*4+1]*150+d[i*4+2]*29)/256;
    const B=40,bw=Math.ceil(W/B)+1,bh=Math.ceil(H/B)+1,G=new Float32Array(bw*bh);
    for(let j=0;j<bh;j++) for(let i=0;i<bw;i++){ const v=[]; for(let y=Math.max(0,j*B-40);y<Math.min(H,j*B+40);y+=4) for(let u=Math.max(0,i*B-40);u<Math.min(W,i*B+40);u+=4) v.push(g[y*W+u]); v.sort((a,b)=>a-b); G[j*bw+i]=v[Math.floor(v.length*.7)]||200; }
    const D=new Float32Array(n); for(let y=0;y<H;y++) for(let u=0;u<W;u++){ const a=u/B,b=y/B,i=a|0,j=b|0,p=a-i,q=b-j,J=Math.min(bh-1,j+1); D[y*W+u]=Math.max(0,(G[j*bw+i]*(1-p)+G[j*bw+i+1]*p)*(1-q)+(G[J*bw+i]*(1-p)+G[J*bw+i+1]*p)*q-g[y*W+u]); }
    const sm=Float32Array.from(D.filter((_,i)=>i%7===0)).sort(), top=sm[Math.floor(sm.length*.97)];
    const comps=b=>{ const lab=new Int32Array(n),C=[],st=new Int32Array(n); for(let s=0;s<n;s++){ if(!b[s]||lab[s]) continue; const id=C.length+1; let t=0,k=0,x0=W,x1=0,y0=H,y1=0,sx=0,sy=0; st[t++]=s; lab[s]=id; const px=[];
        while(t){ const p=st[--t],u=p%W,y=(p-u)/W; k++; if(k<4000) px.push(p); sx+=u; sy+=y; if(u<x0)x0=u; if(u>x1)x1=u; if(y<y0)y0=y; if(y>y1)y1=y; for(let dy=-1;dy<2;dy++) for(let dx=-1;dx<2;dx++){ const a=u+dx,e=y+dy; if(a<0||e<0||a>=W||e>=H) continue; const r=e*W+a; if(b[r]&&!lab[r]){ lab[r]=id; st[t++]=r; } } }
        C.push({n:k,px,w:x1-x0+1,h:y1-y0+1,x0,x1,y0,y1,cx:sx/k,cy:sy/k}); } return C; };
    const one=(thr,dil)=>{
      const T=Math.max(12,top*thr),b=new Uint8Array(n); for(let i=0;i<n;i++) b[i]=D[i]>T?1:0;
      const kill=o=>{ if(o.n<4000) o.px.forEach(p=>b[p]=0); o.dead=1; }; let C=comps(b);
      const S=C.filter(o=>o.n>=16&&o.n<300&&o.w<22&&o.h<22); let bs=0,bm=0,by=0;
      for(let k=-14;k<=14;k++) for(let y=H*.35;y<H*.97;y+=2){ let v=0; for(const o of S) if(Math.abs(o.cy-(y+k*.006*o.cx))<4) v++; if(v>bs){ bs=v; bm=k*.006; by=y; } }
      const off=o=>Math.abs(o.cy-(by+bm*o.cx));
      for(const o of C){ if(o.n<22) kill(o); else if(bs>5&&o.w<22&&o.h<22&&off(o)<8) kill(o); else if(bs>5&&o.w>14&&o.h<19&&off(o)<10) kill(o);
        else if(o.y1>=H-2&&o.h<H*.2) kill(o); else if(o.y0<=1&&o.h<H*.08) kill(o); else if(o.x0<45&&o.w<28&&o.h<28) kill(o); else if(o.x0>W*.9&&(o.h>H*.8||o.x1>=W-2&&o.w<40)) kill(o); }
      let q=b; if(dil){ q=new Uint8Array(n); for(let y=0;y<H-1;y++) for(let u=0;u<W-1;u++) if(b[y*W+u]||b[y*W+u+1]||b[(y+1)*W+u]||b[(y+1)*W+u+1]) q[y*W+u]=1; }
      let x0=W,x1=0; for(let y=0;y<H;y++) for(let u=0;u<W;u++) if(q[y*W+u]){ if(u<x0)x0=u; if(u>x1)x1=u; } if(x1-x0<60) return null;
      const m=document.createElement('canvas'); m.width=W; m.height=H; const mx=m.getContext('2d'),I=mx.createImageData(W,H); for(let i=0;i<n;i++){ const v=q[i]?0:255; I.data[i*4]=I.data[i*4+1]=I.data[i*4+2]=v; I.data[i*4+3]=255; } mx.putImageData(I,0,0);
      return hh=>{ const s=hh/(H+60),o=document.createElement('canvas'); o.width=Math.round((x1-x0+60)*s); o.height=hh; const ox=o.getContext('2d'); ox.fillStyle='#fff'; ox.fillRect(0,0,o.width,hh); ox.imageSmoothingQuality='high';
        // thu nhỏ hai nấc cho nét mềm
        const h1=document.createElement('canvas'); h1.width=W/2; h1.height=H/2; h1.getContext('2d').drawImage(m,0,0,W/2,H/2); ox.drawImage(h1,x0/2,0,(x1-x0)/2,H/2,30*s,30*s,(x1-x0)*s,H*s); return o; };
    };
    return [one(.38,0),one(.3,1),one(.5,0)];
  }
  const V=[['vie',7,0,90],['vie',13,2,64],['eng',7,0,90],['eng',7,1,90],['eng',13,1,64],['eng',7,2,90]];
  let wk=null;
  async function worker(){
    if(wk) return wk; if(!window.Tesseract) await new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='ocr/tesseract.min.js'; s.onload=ok; s.onerror=no; document.head.append(s); });
    const u=f=>new URL('ocr/'+f,location.href).href, o={workerPath:u('worker.min.js'),corePath:u('core.wasm.js'),langPath:u('').replace(/\/$/,''),workerBlobURL:false,cacheMethod:'none',gzip:true};
    const mk=l=>Tesseract.createWorker(l,1,o); const [vie,eng]=await Promise.all([mk('vie'),mk('eng')]); return wk={vie,eng}; }
  const stop=()=>{ if(wk){ wk.vie.terminate(); wk.eng.terminate(); wk=null; } };
  async function read(src){ const w=await worker(), im=new Image(); await new Promise((ok,no)=>{ im.onload=ok; im.onerror=no; im.src=src; }); const P=prep(im);
    const go=async l=>{ const out=[]; for(const [lg,psm,k,h] of V){ if(lg!==l||!P[k]) continue; await w[l].setParameters({tessedit_pageseg_mode:String(psm),user_defined_dpi:'150'}); const r=await w[l].recognize(P[k](h)); out.push(r.data.text.replace(/\s+/g,' ').trim()); } return out; };
    return (await Promise.all([go('vie'),go('eng')])).flat(); }
  const CF={}; [['uv',.4],['il',.4],['nu',.5],['ao',.4],['nh',.5],['yg',.5],['ce',.4],['ij',.4],['mn',.5],['au',.6],['eo',.6],['tf',.4],['tl',.4],['do',.6],['gq',.4],['kh',.5],['bh',.6],['rv',.6],['vy',.5]].forEach(([p,c])=>{ CF[p]=CF[p[1]+p[0]]=c; });
  function ed(a,b){ let p=Array.from({length:b.length+1},(_,j)=>j*.9); for(let i=1;i<=a.length;i++){ const q=[i*.7]; for(let j=1;j<=b.length;j++) q.push(Math.min(p[j]+.7,q[j-1]+.9,p[j-1]+(a[i-1]===b[j-1]?0:CF[a[i-1]+b[j-1]]??1))); p=q; } return p[b.length]; }
  // chi phí ghép phiếu với từng tên (càng âm càng giống)
  function cost(reads,names){ const N=names.map(plain),R=reads.map(plain).filter(x=>x.length>=4),o=new Array(N.length).fill(0); if(!R.length) return o;
    for(const x of R){ const v=N.map(n=>ed(x,n)/Math.max(x.length,n.length)), m=v.slice().sort((a,b)=>a-b)[v.length>>1]; v.forEach((c,i)=>o[i]+=(c-m)/R.length); } return o; }
  // thuật toán Hungary: ghép tối ưu cả lớp, số cột ≥ số dòng
  function match(C){ const n=C.length,m=C[0].length,u=new Float64Array(n+1),v=new Float64Array(m+1),p=new Int32Array(m+1),way=new Int32Array(m+1);
    for(let i=1;i<=n;i++){ p[0]=i; let j0=0; const mv=new Float64Array(m+1).fill(1e9),us=new Uint8Array(m+1); do{ us[j0]=1; const i0=p[j0]; let d=1e9,j1=0; for(let j=1;j<=m;j++) if(!us[j]){ const c=C[i0-1][j-1]-u[i0]-v[j]; if(c<mv[j]){ mv[j]=c; way[j]=j0; } if(mv[j]<d){ d=mv[j]; j1=j; } } for(let j=0;j<=m;j++) if(us[j]){ u[p[j]]+=d; v[j]-=d; } else mv[j]-=d; j0=j1; }while(p[j0]); do{ const j1=way[j0]; p[j0]=p[j1]; j0=j1; }while(j0); }
    const r=new Array(n).fill(-1); for(let j=1;j<=m;j++) if(p[j]) r[p[j]-1]=j-1; return r; }
  function assign(readsList,names){ if(!names.length) return readsList.map(()=>null); const C=readsList.map(r=>cost(r,names)), K=C.map(r=>[...r,...readsList.map(()=>0.02)]), A=match(K);
    return A.map((j,i)=>{ if(j>=names.length) return null; const alt=Math.min(1,...C[i].filter((_,k)=>k!==j)), mg=alt-C[i][j]; return {name:names[j],sure:mg>.05,mg}; }); }
  return {read,assign,stop,cost};
})();
