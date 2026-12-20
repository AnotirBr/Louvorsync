import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,signOut,sendPasswordResetEmail} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,onSnapshot,writeBatch,getDoc,setDoc} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
const app=initializeApp({apiKey:"AIzaSyC6VgrFax71tjkw3B9WnBkpVUvQVPoOqgs",authDomain:"louvorsync-98c4f.firebaseapp.com",projectId:"louvorsync-98c4f",storageBucket:"louvorsync-98c4f.firebasestorage.app",messagingSenderId:"737502701327",appId:"1:737502701327:web:b20f979ec657d5a9d8407a"});
const auth=getAuth(app);auth.languageCode='pt';
let db;try{db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})})}catch(e){db=initializeFirestore(app,{})}
const stable=o=>JSON.stringify(o,Object.keys(o).sort()),synced={},COLS=['songs','singers','members','scales'];
const FB={user:null,
 signIn:(e,p)=>signInWithEmailAndPassword(auth,e,p),
 signOut:()=>signOut(auth),
 reset:e=>sendPasswordResetEmail(auth,e),
 async push(col,arr){const m=synced[col]||(synced[col]=new Map()),ids=new Set(),ops=[];
  for(const it of arr){const id=String(it.id),j=stable(it);ids.add(id);if(m.get(id)!==j){ops.push(b=>b.set(doc(db,col,id),JSON.parse(JSON.stringify(it))));m.set(id,j)}}
  for(const id of [...m.keys()])if(!ids.has(id)){ops.push(b=>b.delete(doc(db,col,id)));m.delete(id)}
  for(let i=0;i<ops.length;i+=400){const b=writeBatch(db);ops.slice(i,i+400).forEach(f=>f(b));await b.commit()}},
 publish:data=>setDoc(doc(db,'publicas','escala'),{json:JSON.stringify(data),updated:Date.now()}),
 setPresence:(i,n,v)=>setDoc(doc(db,'presencas',(String(i)+'_'+n).replace(/[\/]/g,'-').slice(0,140)),{i:Number(i),n:String(n),v,at:Date.now()}),
 watchPresence:cb=>onSnapshot(collection(db,'presencas'),s=>{const m={};s.docs.forEach(d=>{const x=d.data();m[x.i+'|'+x.n]=x.v});cb(m)},e=>console.warn(e)),
 watchPublic:cb=>onSnapshot(doc(db,'publicas','escala'),s=>cb(s.exists()?JSON.parse(s.data().json):null),e=>{console.warn(e);cb(null,e)})};
let started=false;
async function start(){if(started)return;started=true;
 try{const meta=doc(db,'meta','app'),ms=await getDoc(meta);if(!ms.exists()){for(const c of COLS)await FB.push(c,window.getLocal(c));await setDoc(meta,{migrated:true,at:Date.now()})}}catch(e){window.fbWarn&&fbWarn(e)}
 FB.watchPresence(m=>window.applyPresence&&applyPresence(m));
 for(const c of COLS)onSnapshot(collection(db,c),snap=>{const arr=snap.docs.map(d=>d.data()),m=synced[c]=new Map();arr.forEach(it=>m.set(String(it.id),stable(it)));window.applyRemote(c,arr)},e=>window.fbWarn&&fbWarn(e))}
onAuthStateChanged(auth,u=>{FB.user=u;window.onFbAuth&&onFbAuth(u);if(u&&!location.hash.startsWith('#ver='))start()});
window.FB=FB;window.fbReady(FB);
