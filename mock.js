// Isolamento: a Demo vive no mesmo endereço (github.io) que a app verdadeira, por isso
// NUNCA toca no armazenamento real do browser — usa uma memória própria que desaparece ao recarregar.
(function(){
  const mk=()=>{const m=new Map();const s={};
    Object.defineProperties(s,{getItem:{value:k=>m.has(String(k))?m.get(String(k)):null},setItem:{value:(k,v)=>{m.set(String(k),String(v));s[String(k)]=String(v);}},
      removeItem:{value:k=>{m.delete(String(k));delete s[String(k)];}},clear:{value:()=>{for(const k of [...m.keys()])delete s[k];m.clear();}},
      key:{value:i=>[...m.keys()][i]??null},length:{get:()=>m.size}});return s;};
  for(const n of ['localStorage','sessionStorage']){try{Object.defineProperty(window,n,{value:mk(),configurable:true});}catch(e){}}
})();
// Supabase falso para a Demo pública da app de Caixa.
// Não faz nenhum pedido à rede: tudo vem de window.DEMO_DB (dados inventados, em data.js).
(function(){
  const DB = () => window.DEMO_DB;
  let nextId = 900000;
  const LOG = window.DEMO_LOG = [];
  const getv = (r, k) => r[k];
  class Q {
    constructor(t){ this.t=t; this.f=[]; this.op='select'; this.ord=[]; this.lim=null; this.rng=null; this.one=false; this.maybe=false; this.head=false; this.cnt=false; this.cols='*'; }
    select(c, o){ if(this.op==='select'){ this.cols=c||'*'; } this.ret=true; if(o&&o.head) this.head=true; if(o&&o.count) this.cnt=true; return this; }
    eq(k,v){ this.f.push(r=>String(getv(r,k))===String(v)); return this; }
    neq(k,v){ this.f.push(r=>String(getv(r,k))!==String(v)); return this; }
    gt(k,v){ this.f.push(r=>getv(r,k)!=null&&getv(r,k)>v); return this; }
    gte(k,v){ this.f.push(r=>getv(r,k)!=null&&getv(r,k)>=v); return this; }
    lt(k,v){ this.f.push(r=>getv(r,k)!=null&&getv(r,k)<v); return this; }
    lte(k,v){ this.f.push(r=>getv(r,k)!=null&&getv(r,k)<=v); return this; }
    in(k,a){ const s=new Set((a||[]).map(String)); this.f.push(r=>s.has(String(getv(r,k)))); return this; }
    is(k,v){ this.f.push(r=>v===null?getv(r,k)==null:getv(r,k)===v); return this; }
    not(k,op,v){ if(op==='is') this.f.push(r=>v===null?getv(r,k)!=null:getv(r,k)!==v); else if(op==='in'){ const s=String(v).replace(/[()]/g,'').split(','); this.f.push(r=>!s.includes(String(getv(r,k)))); } else this.f.push(r=>String(getv(r,k))!==String(v)); return this; }
    like(k,p){ const re=new RegExp('^'+String(p).replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/%/g,'.*')+'$'); this.f.push(r=>re.test(String(getv(r,k)||''))); return this; }
    ilike(k,p){ const re=new RegExp('^'+String(p).replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/%/g,'.*')+'$','i'); this.f.push(r=>re.test(String(getv(r,k)||''))); return this; }
    or(){ return this; } filter(){ return this; } match(o){ for(const k in o) this.eq(k,o[k]); return this; } contains(){ return this; } textSearch(){ return this; }
    order(k,o){ this.ord.push([k,!(o&&o.ascending===false)]); return this; }
    limit(n){ this.lim=n; return this; }
    range(a,b){ this.rng=[a,b]; return this; }
    single(){ this.one=true; return this; }
    maybeSingle(){ this.one=true; this.maybe=true; return this; }
    insert(rows){ this.op='insert'; this.rows=[].concat(rows); return this; }
    upsert(rows){ this.op='upsert'; this.rows=[].concat(rows); return this; }
    update(v){ this.op='update'; this.val=v; return this; }
    delete(){ this.op='delete'; return this; }
    _tab(){ const d=DB(); if(!d[this.t]) d[this.t]=[]; return d[this.t]; }
    _run(){
      const T=this._tab(); LOG.push(this.op+' '+this.t+' '+this.cols);
      if(this.op==='insert'||this.op==='upsert'){
        const out=this.rows.map(r=>{ const n={id:r.id??(nextId++), criado_em:new Date().toISOString(), ...r}; const i=T.findIndex(x=>x.id===n.id); if(i>=0) T[i]={...T[i],...n}; else T.push(n); return n; });
        if(this.t==='caixa_envios_email') out.forEach(n=>{n.estado=n.estado||'pendente';setTimeout(()=>{const r=DB().caixa_envios_email.find(x=>x.id===n.id);if(r){r.estado='enviado';r.enviado_em=new Date().toISOString();}},6000);});  // na Demo o «Mac» envia sozinho
        return {data:this.ret?(this.one?out[0]:out):null, error:null};
      }
      let R=T.filter(r=>this.f.every(fn=>fn(r)));
      if(this.op==='update'){ R.forEach(r=>Object.assign(r,this.val)); return {data:this.ret?R:null,error:null}; }
      if(this.op==='delete'){ const s=new Set(R); DB()[this.t]=T.filter(r=>!s.has(r)); return {data:null,error:null}; }
      for(const [k,asc] of [...this.ord].reverse()) R=[...R].sort((a,b)=>{ const x=a[k],y=b[k]; if(x==y) return 0; if(x==null) return 1; if(y==null) return -1; return (x<y?-1:1)*(asc?1:-1); });
      const count=R.length;
      if(this.rng) R=R.slice(this.rng[0],this.rng[1]+1);
      if(this.lim!=null) R=R.slice(0,this.lim);
      R=R.map(r=>({...r}));
      if(this.head) return {data:null,count,error:null};
      if(this.one){ if(!R.length) return this.maybe?{data:null,error:null}:{data:null,error:{message:'not found',code:'PGRST116'}}; return {data:R[0],error:null,count}; }
      return {data:R,error:null,count};
    }
    then(res,rej){ return Promise.resolve().then(()=>this._run()).then(res,rej); }
  }
  // um PDF mínimo (página em branco) para «Abrir PDF» / «Partilhar»
  const PDF=`%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj 2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj 3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF`;
  const bucket = () => ({
    list: async()=>({data:[],error:null}),
    download: async()=>({data:new Blob([PDF],{type:'application/pdf'}),error:null}),
    upload: async(p)=>({data:{path:p},error:null}),
    remove: async()=>({data:[],error:null}),
    move: async()=>({data:{},error:null}),
    copy: async()=>({data:{},error:null}),
    createSignedUrl: async()=>({data:{signedUrl:'data:application/pdf;base64,'+btoa(PDF)},error:null}),
    createSignedUrls: async(ps)=>({data:(ps||[]).map(p=>({path:p,signedUrl:'data:application/pdf;base64,'+btoa(PDF)})),error:null}),
    getPublicUrl: ()=>({data:{publicUrl:'#'}}),
  });
  const user={id:'00000000-0000-0000-0000-000000000demo',email:'demo@exemplo.pt'};
  const sb={
    from:t=>new Q(t),
    rpc:async()=>({data:null,error:null}),
    storage:{from:bucket},
    functions:{invoke:async()=>({data:null,error:{message:'Indisponível na demonstração'}})},
    channel:()=>({on(){return this;},subscribe(){return this;}}), removeChannel(){},
    auth:{
      getSession:()=>new Promise(r=>setTimeout(()=>r({data:{session:{user,access_token:'demo'}},error:null}),300)),
      getUser:async()=>({data:{user},error:null}),
      signInWithPassword:async()=>({data:{user},error:null}),
      signOut:async()=>({error:null}),
      onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),
      mfa:{getAuthenticatorAssuranceLevel:async()=>({data:{currentLevel:'aal2'}}),listFactors:async()=>({data:{totp:[],all:[]}}),enroll:async()=>({data:null,error:{message:'demo'}}),challengeAndVerify:async()=>({error:null}),unenroll:async()=>({})},
    },
  };
  window.supabase={createClient:()=>sb};
  try{ localStorage.setItem('caixa_cfg',JSON.stringify({url:'https://demo.invalid',key:'demo'})); sessionStorage.setItem('caixa_ver','1'); }catch(e){}
  window.DEMO_ORIG=JSON.parse(JSON.stringify(window.DEMO_DB));
})();
