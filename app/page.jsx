"use client";
import { useEffect, useState } from "react";
import routes from "../lib/routes.json";
import { db, auth } from "../lib/firebase";
import { doc, onSnapshot, setDoc, serverTimestamp } from "firebase/firestore";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";

export default function Home({initialRoute}) {
 const [route,setRoute]=useState(initialRoute || routes[0].id), [mode,setMode]=useState("passenger");
 const [data,setData]=useState(null), [local,setLocal]=useState({});
 const [user,setUser]=useState(null), [msg,setMsg]=useState(""), [location,setLocation]=useState("");
 const [report,setReport]=useState(""), [email,setEmail]=useState(""), [password,setPassword]=useState("");
 const [seats,setSeats]=useState(12), [eta,setEta]=useState(8), [place,setPlace]=useState("");
 useEffect(()=>{try {setLocal(JSON.parse(localStorage.getItem("transit-demo")||"{}"))} catch {}},[]);
 useEffect(()=>{if(!auth)return;return onAuthStateChanged(auth,async u=>{setUser(u && (await u.getIdTokenResult()).claims.admin===true?u:null)})},[]);
 useEffect(()=>{setData(null); if(!db)return;return onSnapshot(doc(db,"routes",route),s=>setData(s.exists()?s.data():null),()=>setMsg("Amakuru ya cloud ntabonetse."))},[route]);
 const current=db?data:local[route];
 async function save(patch){
  setMsg("");
  try{
   if(db){if(!user)throw Error("Injira nka Admin."); await setDoc(doc(db,"routes",route),{...patch,updatedAt:serverTimestamp(),updatedByUid:user.uid},{merge:true});}
   else {const next={...local,[route]:{...local[route],...patch,updatedAt:new Date().toISOString()}};localStorage.setItem("transit-demo",JSON.stringify(next));setLocal(next);}
   setMsg("Amakuru yabitswe.");
  }catch(e){setMsg(e.message)}
 }
 async function login(e){e.preventDefault();try{const c=await signInWithEmailAndPassword(auth,email,password);if((await c.user.getIdTokenResult(true)).claims.admin!==true){await signOut(auth);throw Error("Nta burenganzira bwa Admin.");}setPassword("");setMsg("");}catch(e){setMsg(e.message)}}
 function update(e){e.preventDefault();save({status:seats===0?"Yuzuye":"Iri mu nzira",seats:Number(seats),eta:Number(eta),location:place.trim(),report:report.trim()});}
 function passenger(e){e.preventDefault(); if(db){setMsg("Raporo rusange ntiremezwa muri cloud; vugana na Admin.");return;}save({report:report.trim(),location:location.trim()||"Umugenzi"});setReport("");}
 return <main><header><div className="brand">🚌 SlideMove <small>Kigali Hub</small></div><p>Amakuru y'ingendo zo muri Kigali</p><span className="pill">{db?"Firebase cloud":"Local demo · this device only"}</span></header>
 <section className="tabs"><button className={mode==="passenger"?"active":""} onClick={()=>{setMode("passenger");setMsg("")}}>Umugenzi</button><button className={mode==="admin"?"active":""} onClick={()=>{setMode("admin");setMsg("")}}>Umushoferi / Admin</button></section>
 <section className="card"><h2>Hitamo icyerekezo</h2><label>Inzira<select value={route} onChange={e=>{setRoute(e.target.value);setMsg("")}}>{routes.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></label><label>Aho uri<input value={location} onChange={e=>setLocation(e.target.value)} placeholder="Urugero: Nyabugogo"/></label></section>
 <section className="card"><h2>{routes.find(r=>r.id===route)?.name}</h2>{current?<><span className="pill">{current.status||"Raporo"}</span><div className="stats"><div><strong>{current.eta??"—"}</strong><small>Iminota</small></div><div><strong>{current.seats??"—"}</strong><small>Imyanya</small></div></div><p>Aho igeze: {current.location||"—"}</p><p>Amakuru: {current.report||"—"}</p></>:<p>Nta makuru araboneka kuri iyi nzira.</p>}</section>
 {mode==="passenger"?<section className="card"><h2>Tanga amakuru</h2><form onSubmit={passenger}><label>Raporo<input required maxLength={250} value={report} onChange={e=>setReport(e.target.value)}/></label><button>Ohereza</button></form></section>:<section className="card"><h2>Admin</h2>{db&&!user?<form onSubmit={login}><label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/></label><button>Injira</button></form>:<><p>{db?"Admin authenticated":"Local demo controls (not secure)"}</p><form onSubmit={update}><label>Imyanya<input type="number" required min="0" max="60" value={seats} onChange={e=>setSeats(e.target.value)}/></label><label>Iminota<input type="number" required min="0" max="120" value={eta} onChange={e=>setEta(e.target.value)}/></label><label>Aho igeze<input required maxLength={100} value={place} onChange={e=>setPlace(e.target.value)}/></label><label>Amakuru<input maxLength={250} value={report} onChange={e=>setReport(e.target.value)}/></label><button>Bika amakuru</button></form>{db&&<button onClick={()=>signOut(auth)}>Sohoka</button>}</>}</section>}
 {msg&&<p role="status">{msg}</p>}</main>
}
