import {useState} from 'react';import {Link,NavLink} from 'react-router-dom';import {Globe,Code2,Clapperboard,Palette,Megaphone,Leaf,Landmark,GraduationCap,HeartPulse,Rocket,Building2,Menu,X,MessageCircle,ArrowRight,Circle} from 'lucide-react';const I={Globe,Code2,Clapperboard,Palette,Megaphone,Leaf,Landmark,GraduationCap,HeartPulse,Rocket,Building2,Menu,X,MessageCircle,ArrowRight,Circle};
import {SITE} from './config';import {SERVICES} from './data';import {track,waLink} from './lib';
export const Icon=({n,...p})=>{const C=I[n]||I.Circle;return <C aria-hidden="true" {...p}/>};
const NAV=[['/','Home'],['/about','About'],['/services','Services'],['/portfolio','Projects'],['/industries','Industries'],['/process','Process'],['/contact','Contact']];
export function Header(){const [o,s]=useState(false);
 return <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-forest/10"><div className="wrap flex h-16 items-center justify-between">
 <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-forest"><span className="grid h-8 w-8 place-items-center rounded-lg bg-forest"><I.Leaf size={18} className="text-emerald" aria-hidden/></span>Scrapify Ecotech</Link>
 <nav aria-label="Main" className="hidden lg:flex gap-6">{NAV.map(([t,l])=><NavLink key={t} to={t} end className={({isActive})=>'text-sm font-semibold hover:text-emerald '+(isActive?'text-emerald':'')}>{l}</NavLink>)}</nav>
 <Link to="/contact" className="btn-p hidden lg:inline-flex !py-2">Discuss Your Project</Link>
 <button className="lg:hidden" aria-label="Toggle menu" aria-expanded={o} onClick={()=>s(!o)}>{o?<I.X/>:<I.Menu/>}</button></div>
 {o&&<nav aria-label="Mobile" className="lg:hidden border-t bg-white px-5 py-3">{NAV.map(([t,l])=><Link key={t} to={t} onClick={()=>s(false)} className="block py-2 font-semibold">{l}</Link>)}</nav>}</header>}
export function Footer(){const [ok,setOk]=useState(false);
 return <footer className="bg-forest text-white/80"><div className="wrap grid gap-10 py-14 md:grid-cols-4">
 <div><p className="font-display text-xl text-white">Scrapify Ecotech</p><p className="mt-2 text-sm">Private Limited</p>
  <div className="mt-4 flex flex-wrap gap-3 text-sm">{Object.entries(SITE.social).map(([k,v])=><a key={k} href={v} rel="noopener noreferrer" className="underline">{k}</a>)}</div></div>
 <div><p className="font-semibold text-white">Services</p>{SERVICES.map(s=><Link key={s.slug} className="mt-2 block text-sm hover:text-white" to={'/services/'+s.slug}>{s.title}</Link>)}</div>
 <address className="not-italic text-sm space-y-2"><p className="font-semibold text-white">Contact</p><p>{SITE.address}</p><p>{SITE.email}</p><p>{SITE.phone}</p></address>
 <div><p className="font-semibold text-white">Newsletter</p>
  {ok?<p className="mt-2 text-sm">Newsletter signup is a placeholder. Connect it to your email provider in Footer.</p>:
  <form className="mt-2 flex gap-2" onSubmit={e=>{e.preventDefault();setOk(true)}}><label className="sr-only" htmlFor="nl">Email</label><input id="nl" type="email" required placeholder="Email address" className="min-w-0 flex-1 rounded-full px-4 py-2 text-charcoal"/><button className="btn-p !px-4 !py-2">Join</button></form>}</div></div>
 <p className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} Scrapify Ecotech Private Limited. All rights reserved.</p></footer>}
export const WhatsApp=()=><a href={waLink()} target="_blank" rel="noopener noreferrer" onClick={()=>track('whatsapp_click')} aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-emerald text-white shadow-lg hover:bg-forest"><I.MessageCircle/></a>;
export const Head=({title,sub})=><section className="bg-mist"><div className="wrap py-16"><h1 className="max-w-3xl text-4xl font-bold text-forest md:text-5xl">{title}</h1>{sub&&<p className="mt-4 max-w-2xl text-lg">{sub}</p>}</div></section>;
export const CTA=({text='Have a project in mind?'})=><section className="bg-forest"><div className="wrap flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center"><h2 className="text-3xl font-bold text-white">{text}</h2><Link to="/contact" className="btn-p">Discuss Your Project</Link></div></section>;
export const ServiceCard=({s})=><article className="flex flex-col rounded-2xl border border-forest/10 bg-white p-6 transition-shadow hover:shadow-xl"><span className="grid h-12 w-12 place-items-center rounded-xl bg-mint text-emerald"><Icon n={s.icon}/></span>
 <h3 className="mt-4 text-xl font-bold text-forest">{s.title}</h3><p className="mt-2 flex-1">{s.short}</p>
 <Link to={'/services/'+s.slug} className="mt-4 inline-flex items-center gap-1 font-semibold text-emerald">Learn More <I.ArrowRight size={16} aria-hidden/></Link></article>;
export function EnquiryForm({service=''}){
 const [v,setV]=useState({name:'',org:'',email:'',phone:'',service,budget:'',msg:''}),[e,setE]=useState({}),[st,setSt]=useState('idle');
 const set=k=>x=>setV({...v,[k]:x.target.value});
 async function submit(ev){ev.preventDefault();const er={};
  if(v.name.trim().length<2)er.name='Enter your full name.';if(!/^\S+@\S+\.\S+$/.test(v.email))er.email='Enter a valid email address.';
  if(v.phone&&!/^[+\d\s()-]{7,16}$/.test(v.phone))er.phone='Enter a valid phone number.';if(!v.service)er.service='Choose a service.';if(v.msg.trim().length<10)er.msg='Describe your project in at least 10 characters.';
  setE(er);if(Object.keys(er).length)return;setSt('sending');
  if(SITE.formEndpoint){try{const r=await fetch(SITE.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(v)});if(!r.ok)throw 0;track('enquiry_submit',{service:v.service});setSt('done')}catch{setSt('error')}}
  else{track('enquiry_submit',{service:v.service,mode:'mailto'});location.href=`mailto:${SITE.email}?subject=${encodeURIComponent('Project enquiry: '+v.service)}&body=${encodeURIComponent(Object.entries(v).map(([k,x])=>k+': '+x).join('\n'))}`;setSt('mailto')}}
 if(st==='done')return <div role="status" className="rounded-2xl bg-mint p-8"><h3 className="text-2xl font-bold text-forest">Thank you. We have your enquiry.</h3><p className="mt-2">We will reply to {v.email} shortly.</p></div>;
 if(st==='mailto')return <div role="status" className="rounded-2xl bg-mint p-8"><h3 className="text-2xl font-bold text-forest">Your email app should now be open.</h3><p className="mt-2">Send the drafted email to complete your enquiry. This form is not yet connected to a server.</p></div>;
 const F=({k,l,t='text',req,children})=><div><label htmlFor={k} className="block text-sm font-semibold">{l}{req&&' *'}</label>{children||<input id={k} type={t} value={v[k]} onChange={set(k)} aria-invalid={!!e[k]} aria-describedby={e[k]?k+'e':undefined} className="mt-1 w-full rounded-lg border border-forest/20 px-4 py-2.5"/>}{e[k]&&<p id={k+'e'} className="mt-1 text-sm text-red-700">{e[k]}</p>}</div>;
 return <form onSubmit={submit} noValidate className="grid gap-4 rounded-2xl border border-forest/10 bg-white p-6 md:grid-cols-2">
 <F k="name" l="Full name" req/><F k="org" l="Organization name"/><F k="email" l="Email address" t="email" req/><F k="phone" l="Phone number" t="tel"/>
 <F k="service" l="Service required" req><select id="service" value={v.service} onChange={set('service')} className="mt-1 w-full rounded-lg border border-forest/20 px-4 py-2.5"><option value="">Select a service</option>{SERVICES.map(s=><option key={s.slug}>{s.title}</option>)}</select></F>
 <F k="budget" l="Project budget (optional)"><select id="budget" value={v.budget} onChange={set('budget')} className="mt-1 w-full rounded-lg border border-forest/20 px-4 py-2.5"><option value="">Prefer not to say</option><option>Under ₹50,000</option><option>₹50,000 to ₹2,00,000</option><option>₹2,00,000 to ₹10,00,000</option><option>Above ₹10,00,000</option></select></F>
 <div className="md:col-span-2"><F k="msg" l="Project description" req><textarea id="msg" rows="5" value={v.msg} onChange={set('msg')} aria-invalid={!!e.msg} className="mt-1 w-full rounded-lg border border-forest/20 px-4 py-2.5"/></F></div>
 <div className="md:col-span-2">{st==='error'&&<p role="alert" className="mb-3 text-red-700">Could not send. Please try again or use WhatsApp.</p>}<button disabled={st==='sending'} className="btn-p">{st==='sending'?'Sending...':'Send Project Enquiry'}</button></div></form>}
