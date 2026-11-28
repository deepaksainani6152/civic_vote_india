import React, { useMemo, useState } from 'react'
import {
  Activity, ArrowRight, BarChart3, Bell, CheckCircle2, ChevronDown,
  CircleHelp, ClipboardList, Clock3, FileCheck2, Fingerprint, Home,
  LogOut, Menu, Plus, Search, ShieldCheck, SlidersHorizontal, Users,
  Vote, X, MapPin, CalendarDays, LockKeyhole
} from 'lucide-react'

const initialElections = [
  { id: 1, title: 'Lok Sabha General Election', type: 'Lok Sabha', region: 'India · Demo dataset', status: 'Active', start: '2026-11-28', end: '2026-11-30', voters: 12500, votes: 8235 },
  { id: 2, title: 'Telangana State Assembly', type: 'Assembly', region: 'Telangana', status: 'Upcoming', start: '2026-12-08', end: '2026-12-09', voters: 4200, votes: 0 },
  { id: 3, title: 'Hyderabad Municipal Election', type: 'Municipal', region: 'Hyderabad', status: 'Completed', start: '2026-10-12', end: '2026-10-12', voters: 3100, votes: 2784 },
]
const candidates = [
  { id: 'c1', name: 'Aarav Sharma', party: 'People First Party', symbol: '🌾', constituency: 'Hyderabad Central', votes: 3420, color: 'bg-orange-500' },
  { id: 'c2', name: 'Meera Reddy', party: 'Progress Alliance', symbol: '🪷', constituency: 'Hyderabad Central', votes: 2910, color: 'bg-blue-600' },
  { id: 'c3', name: 'Kabir Khan', party: 'National Reform Front', symbol: '✋', constituency: 'Hyderabad Central', votes: 1905, color: 'bg-emerald-600' },
]
const nav = [
  ['Overview', Home], ['Elections', ClipboardList], ['Voting booth', Vote],
  ['Results', BarChart3], ['Voter directory', Users], ['Audit & integrity', ShieldCheck],
]

function Brand() {
  return <div className="flex items-center gap-3">
    <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-orange-500 via-white to-emerald-500 text-xl shadow-sm">🇮🇳</div>
    <div><div className="text-lg font-extrabold tracking-tight text-slate-900">CivicVote</div><div className="text-[10px] font-bold tracking-[.2em] text-slate-500">INDIA EDITION</div></div>
  </div>
}
function Status({ value }) {
  const styles = value === 'Active' ? 'bg-emerald-50 text-emerald-700' : value === 'Upcoming' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles}`}>{value}</span>
}
function Stat({ label, value, note, icon: Icon, tone }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between"><span className="text-sm font-medium text-slate-500">{label}</span><span className={`rounded-xl p-2 ${tone}`}><Icon size={19}/></span></div>
    <div className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{value}</div>
    <div className="mt-1 text-xs text-slate-500">{note}</div>
  </div>
}
function Login({ onLogin }) {
  const [role, setRole] = useState('Voter')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  function submit(e) {
    e.preventDefault()
    if (!identifier.trim() || !password.trim()) { setError('Enter both your email / demo ID and password.'); return }
    onLogin(role)
  }
  return <div className="min-h-screen bg-[#f4f7fb]">
    <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 py-10 lg:grid-cols-2 lg:px-10">
      <div className="hidden lg:block">
        <Brand/>
        <div className="mt-16 max-w-xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold text-orange-700"><span>●</span> DEMO ELECTION PLATFORM</div>
          <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight text-slate-900">Your voice.<br/><span className="text-blue-700">Your choice.</span><br/>A transparent process.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">A modern election-management experience for learning, organizational polls and secure voting workflows.</p>
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            {['Identity checks','One vote per user','Auditable results'].map((x,i)=><div key={x} className="rounded-2xl border border-slate-200 bg-white p-4"><div className="mb-3 text-blue-700">{[<Fingerprint/>,<ShieldCheck/>,<FileCheck2/>][i]}</div><div className="text-xs font-bold text-slate-700">{x}</div></div>)}
          </div>
        </div>
        <div className="mt-16 flex items-center gap-2 text-xs text-slate-400"><ShieldCheck size={15}/> Prototype only · Not an official Election Commission of India service</div>
      </div>
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 lg:hidden"><Brand/></div>
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60 sm:p-9">
          <div className="mb-7"><div className="text-sm font-semibold text-blue-700">WELCOME TO CIVICVOTE</div><h2 className="mt-2 text-3xl font-bold text-slate-900">Sign in to continue</h2><p className="mt-2 text-sm text-slate-500">Choose your account type to access the demo portal.</p></div>
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            {['Voter','Admin'].map(r=><button key={r} onClick={()=>{setRole(r);setError('')}} className={`rounded-lg py-3 text-sm font-bold transition ${role===r?'bg-white text-blue-700 shadow-sm':'text-slate-500'}`}>{r==='Voter'?'🗳️ Voter Login':'🛡️ Admin Login'}</button>)}
          </div>
          <form className="mt-6 space-y-4" onSubmit={submit}>
            <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-700">{role==='Voter'?'Email or Demo Voter ID':'Admin email'}</span><input value={identifier} onChange={e=>setIdentifier(e.target.value)} placeholder={role==='Voter'?'demo.voter@civicvote.in':'admin@civicvote.in'} className="w-full rounded-xl border border-slate-300 px-4 py-3.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"/></label>
            <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-700">Password</span><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" className="w-full rounded-xl border border-slate-300 px-4 py-3.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"/></label>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-800">Sign in as {role} <ArrowRight size={17}/></button>
          </form>
          <div className="mt-5 rounded-xl bg-blue-50 p-3 text-xs leading-5 text-blue-800"><b>Demo sign-in:</b> Enter any non-empty ID/email and password. This is a frontend-only preview; real JWT authentication must be connected to your Auth Service.</div>
          <div className="mt-6 text-center text-xs text-slate-400">By continuing, you acknowledge this is a hackathon demonstration.</div>
        </div>
      </div>
    </div>
  </div>
}

export default function App() {
  const [user, setUser] = useState(null)
  const [active, setActive] = useState('Overview')
  const [elections, setElections] = useState(initialElections)
  const [query, setQuery] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [showVote, setShowVote] = useState(false)
  const [selectedCandidate, setSelectedCandidate] = useState('')
  const [voted, setVoted] = useState(false)
  const [notice, setNotice] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const [newElection, setNewElection] = useState({title:'', type:'Lok Sabha', region:'', start:'', end:''})
  const isAdmin = user?.role === 'Admin'
  const filtered = useMemo(()=>elections.filter(e=>(e.title+' '+e.type+' '+e.region).toLowerCase().includes(query.toLowerCase())),[elections,query])
  const totalVoters = elections.reduce((a,e)=>a+e.voters,0)
  const totalVotes = elections.reduce((a,e)=>a+e.votes,0)
  function flash(msg) { setNotice(msg); setTimeout(()=>setNotice(''),3000) }
  function createElection(e) {
    e.preventDefault()
    if (!newElection.title || !newElection.region || !newElection.start || !newElection.end) return
    setElections([{...newElection,id:Date.now(),status:'Upcoming',voters:0,votes:0},...elections])
    setShowCreate(false); setNewElection({title:'',type:'Lok Sabha',region:'',start:'',end:''}); flash('Demo election created successfully.')
  }
  function castVote() {
    if (!selectedCandidate) return
    setVoted(true); setShowVote(false); flash('Demo vote submitted. No real ballot was transmitted.')
  }
  if (!user) return <Login onLogin={role=>{setUser({role});setActive('Overview')}}/>
  const pageTitle = active === 'Overview' ? `${isAdmin?'Admin':'Voter'} dashboard` : active
  return <div className="min-h-screen bg-slate-50">
    {notice && <div className="fixed right-5 top-5 z-[60] flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl"><CheckCircle2 size={18} className="text-emerald-400"/>{notice}</div>}
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 sm:px-7">
        <div className="flex items-center gap-3"><button className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" onClick={()=>setMobileNav(!mobileNav)}><Menu/></button><Brand/></div>
        <div className="hidden items-center gap-5 sm:flex"><button className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100"><Bell size={19}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500"/></button><div className="h-8 w-px bg-slate-200"/><div className="text-right"><div className="text-sm font-bold text-slate-800">{user.role} account</div><div className="text-xs text-slate-400">Demo session</div></div><div className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 font-bold text-blue-700">{user.role[0]}</div></div>
      </div>
    </header>
    <div className="mx-auto flex max-w-[1600px]">
      <aside className={`${mobileNav?'fixed inset-y-16 left-0 z-40 block shadow-2xl':'hidden'} w-64 shrink-0 border-r border-slate-200 bg-white p-4 lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-4rem)]`}>
        <div className="mb-3 px-3 pt-3 text-[10px] font-bold tracking-[.18em] text-slate-400">WORKSPACE</div>
        <nav className="space-y-1">{nav.filter(([name])=>isAdmin || !['Voter directory','Audit & integrity'].includes(name)).map(([name,Icon])=><button key={name} onClick={()=>{setActive(name);setMobileNav(false)}} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${active===name?'bg-blue-50 text-blue-700':'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}><Icon size={18}/>{name}{active===name&&<span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-700"/>}</button>)}</nav>
        <div className="mt-10 rounded-2xl bg-gradient-to-br from-[#10213d] to-[#1c4678] p-4 text-white"><div className="flex items-center gap-2 text-sm font-bold"><ShieldCheck size={17}/> Secure by design</div><p className="mt-2 text-xs leading-5 text-blue-100">Identity checks, vote integrity and audit visibility are key platform goals.</p><div className="mt-4 flex items-center gap-2 text-[10px] font-bold tracking-wider text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400"/> DEMO ENVIRONMENT</div></div>
        <button onClick={()=>setUser(null)} className="mt-8 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-500 hover:bg-red-50 hover:text-red-600"><LogOut size={18}/> Sign out</button>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-7 lg:p-9">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-400"><span>Workspace</span><span>/</span><span className="text-blue-700">{active}</span></div><h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{pageTitle}</h1><p className="mt-1 text-sm text-slate-500">{isAdmin?'Manage election activity and review platform health.':'Explore available demo elections and your voting activity.'}</p></div>{isAdmin&&<button onClick={()=>setShowCreate(true)} className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white shadow-md shadow-blue-200 hover:bg-blue-800"><Plus size={17}/> Create election</button>}</div>

        {active==='Overview' && <>
          <div className="mb-7 rounded-3xl bg-gradient-to-r from-[#10213d] via-[#173c68] to-[#23568a] p-6 text-white sm:p-8"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-center"><div className="max-w-xl"><div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-widest text-blue-100">🇮🇳 CIVICVOTE · INDIA EDITION</div><h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">{isAdmin?'Build trust through transparent election management.':'Every voice matters. Make your choice count.'}</h2><p className="mt-3 max-w-lg text-sm leading-6 text-blue-100">{isAdmin?'Monitor election status, participation and system integrity from one workspace.':'Review the demo election details and explore the secure voting journey.'}</p></div><div className="flex h-28 w-28 shrink-0 items-center justify-center self-center rounded-full border border-white/20 bg-white/10 text-5xl">🗳️</div></div></div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Stat label="Total elections" value={elections.length} note="Across demo election types" icon={ClipboardList} tone="bg-blue-50 text-blue-700"/>
            <Stat label="Registered voters" value={totalVoters.toLocaleString('en-IN')} note="Demo voter records" icon={Users} tone="bg-violet-50 text-violet-700"/>
            <Stat label="Votes recorded" value={totalVotes.toLocaleString('en-IN')} note="Aggregate demo tally" icon={Vote} tone="bg-emerald-50 text-emerald-700"/>
            <Stat label="Platform integrity" value="99.9%" note="Illustrative health indicator" icon={ShieldCheck} tone="bg-orange-50 text-orange-700"/>
          </div>
          <div className="mt-7 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-5 flex items-center justify-between"><div><h3 className="font-bold text-slate-900">Election activity</h3><p className="mt-1 text-xs text-slate-500">Current and recent demo elections</p></div><button onClick={()=>setActive('Elections')} className="text-xs font-bold text-blue-700">View all →</button></div><div className="space-y-4">{elections.slice(0,3).map(e=><div key={e.id} className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"><div><div className="font-semibold text-slate-800">{e.title}</div><div className="mt-1 flex items-center gap-2 text-xs text-slate-400"><MapPin size={12}/>{e.region}<span>·</span>{e.type}</div></div><div className="flex items-center gap-3"><Status value={e.status}/><span className="text-xs font-semibold text-slate-500">{e.votes.toLocaleString('en-IN')} votes</span></div></div>)}</div></section>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="font-bold text-slate-900">Integrity checklist</h3><p className="mt-1 text-xs text-slate-500">Design goals for the platform</p><div className="mt-5 space-y-4">{[['JWT authentication','Secure session validation'],['One-person-one-vote','Duplicate vote prevention'],['Anonymous ballot','Separate identity from ballot'],['Auditable tally','Transparent result calculation']].map(([a,b])=><div className="flex gap-3" key={a}><div className="mt-0.5 rounded-lg bg-emerald-50 p-1.5 text-emerald-700"><CheckCircle2 size={15}/></div><div><div className="text-sm font-semibold text-slate-800">{a}</div><div className="text-xs text-slate-400">{b}</div></div></div>)}</div></section>
          </div>
        </>}

        {active==='Elections' && <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="font-bold text-slate-900">All elections</h3><p className="text-xs text-slate-500">Browse Lok Sabha, Assembly and local-body demo elections.</p></div><div className="relative"><Search className="absolute left-3 top-3 text-slate-400" size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search elections..." className="rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500"/></div></div><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="border-b border-slate-100 text-xs text-slate-400"><tr><th className="pb-3 font-semibold">ELECTION</th><th className="pb-3 font-semibold">TYPE</th><th className="pb-3 font-semibold">DATES</th><th className="pb-3 font-semibold">PARTICIPATION</th><th className="pb-3 font-semibold">STATUS</th></tr></thead><tbody>{filtered.map(e=><tr key={e.id} className="border-b border-slate-50 last:border-0"><td className="py-4"><div className="font-semibold text-slate-800">{e.title}</div><div className="mt-1 text-xs text-slate-400">{e.region}</div></td><td className="py-4 text-slate-500">{e.type}</td><td className="py-4 text-xs text-slate-500">{e.start} – {e.end}</td><td className="py-4"><div className="font-semibold text-slate-700">{e.voters?Math.round(e.votes/e.voters*100):0}%</div><div className="mt-1 h-1.5 w-24 rounded-full bg-slate-100"><div className="h-1.5 rounded-full bg-blue-600" style={{width:`${e.voters?Math.min(100,e.votes/e.voters*100):0}%`}}/></div></td><td className="py-4"><Status value={e.status}/></td></tr>)}</tbody></table>{filtered.length===0&&<p className="py-8 text-center text-sm text-slate-400">No matching elections found.</p>}</div></section>}

        {active==='Voting booth' && <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]"><section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="flex items-center gap-3"><div className="rounded-xl bg-blue-50 p-3 text-blue-700"><Vote/></div><div><h3 className="font-bold text-slate-900">Demo voting booth</h3><p className="text-xs text-slate-500">Hyderabad Central · Lok Sabha simulation</p></div></div>{voted?<div className="mt-8 rounded-2xl bg-emerald-50 p-6 text-center"><CheckCircle2 className="mx-auto text-emerald-600" size={38}/><h4 className="mt-3 text-lg font-bold text-emerald-900">Demo vote recorded</h4><p className="mt-1 text-sm text-emerald-700">Your selection was stored only in this browser session.</p></div>:<><div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-800">This is a non-binding educational simulation. Do not enter real voter identity details or use this for a public election.</div><div className="mt-6 space-y-3">{candidates.map(c=><button key={c.id} onClick={()=>setSelectedCandidate(c.id)} className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${selectedCandidate===c.id?'border-blue-500 bg-blue-50 ring-2 ring-blue-100':'border-slate-200 hover:border-slate-300'}`}><span className="grid h-12 w-12 place-items-center rounded-xl bg-slate-100 text-2xl">{c.symbol}</span><span className="min-w-0 flex-1"><span className="block font-bold text-slate-800">{c.name}</span><span className="mt-1 block text-xs text-slate-500">{c.party}</span></span><span className={`grid h-6 w-6 place-items-center rounded-full border ${selectedCandidate===c.id?'border-blue-700 bg-blue-700 text-white':'border-slate-300'}`}>{selectedCandidate===c.id&&<Check size={14}/>}</span></button>)}</div><button disabled={!selectedCandidate} onClick={()=>setShowVote(true)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 py-3.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">Review demo selection <ArrowRight size={16}/></button></>}</section><section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="font-bold text-slate-900">Before you vote</h3><div className="mt-5 space-y-4">{[['Confirm election','Check election name and constituency.'],['Choose one candidate','Review candidate details before selecting.'],['Confirm selection','The demo flow simulates a final confirmation.'],['View results','Results are illustrative and may update separately.']].map(([a,b],i)=><div key={a} className="flex gap-3"><div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">{i+1}</div><div><div className="text-sm font-semibold text-slate-800">{a}</div><p className="mt-1 text-xs text-slate-500">{b}</p></div></div>)}</div></section></div>}

        {active==='Results' && <div className="grid gap-6 xl:grid-cols-[1.3fr_.7fr]"><section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="mb-6 flex items-center justify-between"><div><h3 className="font-bold text-slate-900">Hyderabad Central · Demo results</h3><p className="mt-1 text-xs text-slate-500">Illustrative count · Not official election data</p></div><Status value="Active"/></div><div className="space-y-6">{candidates.map((c,i)=>{const total=candidates.reduce((a,x)=>a+x.votes,0);const pct=Math.round(c.votes/total*100);return <div key={c.id}><div className="mb-2 flex items-center justify-between"><div className="flex items-center gap-3"><span className="text-xl">{c.symbol}</span><div><div className="text-sm font-bold text-slate-800">{c.name}</div><div className="text-xs text-slate-400">{c.party}</div></div></div><div className="text-right"><div className="font-bold text-slate-800">{c.votes.toLocaleString('en-IN')}</div><div className="text-xs text-slate-400">{pct}%</div></div></div><div className="h-3 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${c.color}`} style={{width:`${pct}%`}}/></div></div>})}</div></section><section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="font-bold text-slate-900">Counting transparency</h3><div className="mt-5 space-y-4 text-sm"><div className="flex justify-between"><span className="text-slate-500">Votes counted</span><b>{candidates.reduce((a,c)=>a+c.votes,0).toLocaleString('en-IN')}</b></div><div className="flex justify-between"><span className="text-slate-500">Candidates</span><b>{candidates.length}</b></div><div className="flex justify-between"><span className="text-slate-500">Constituency</span><b>Hyderabad Central</b></div><div className="flex justify-between"><span className="text-slate-500">Last refreshed</span><b>Demo session</b></div></div><div className="mt-6 rounded-xl bg-blue-50 p-4 text-xs leading-5 text-blue-800">Production result calculation should be performed by your Result Service using validated, auditable ballot records.</div></section></div>}

        {active==='Voter directory' && <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="font-bold">Voter directory</h3><p className="mt-2 text-sm text-slate-500">Use synthetic test identities only. In production, protect voter identity data and restrict access by role.</p><div className="mt-5 grid gap-3 sm:grid-cols-3">{[['Verified demo voters','10,240'],['Pending verification','128'],['Duplicate attempts blocked','7']].map(([a,b])=><div className="rounded-xl bg-slate-50 p-4" key={a}><div className="text-xs text-slate-500">{a}</div><div className="mt-2 text-2xl font-bold">{b}</div></div>)}</div></section>}

        {active==='Audit & integrity' && <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="font-bold">Audit & integrity monitor</h3><p className="mt-1 text-xs text-slate-500">Sample control indicators for the hackathon prototype.</p><div className="mt-5 space-y-3">{[['JWT authentication','Planned integration','blue'],['One-vote-per-user constraint','Demo rule','emerald'],['Anonymous ballot separation','Architecture requirement','blue'],['Append-only audit events','Planned integration','amber'],['Independent result tally','Result Service responsibility','blue']].map(([a,b,t])=><div key={a} className="flex flex-col justify-between gap-2 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center"><div className="flex items-center gap-3"><ShieldCheck className="text-emerald-600" size={19}/><span className="text-sm font-semibold text-slate-800">{a}</span></div><span className="text-xs text-slate-500">{b}</span></div>)}</div></section>}

        <footer className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 CivicVote · Hackathon prototype</span><span className="flex items-center gap-1"><CircleHelp size={13}/> Not affiliated with the Election Commission of India</span></footer>
      </main>
    </div>
    {showCreate&&<div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4"><div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-center justify-between"><div><h3 className="text-xl font-bold">Create demo election</h3><p className="mt-1 text-xs text-slate-500">Add an election to this browser session.</p></div><button onClick={()=>setShowCreate(false)} className="rounded-lg p-2 hover:bg-slate-100"><X/></button></div><form onSubmit={createElection} className="mt-5 space-y-4"><label className="block text-sm font-semibold">Election title<input required value={newElection.title} onChange={e=>setNewElection({...newElection,title:e.target.value})} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-500" placeholder="e.g. Campus Student Council Election"/></label><label className="block text-sm font-semibold">Election type<select value={newElection.type} onChange={e=>setNewElection({...newElection,type:e.target.value})} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal"><option>Lok Sabha</option><option>Assembly</option><option>Panchayat</option><option>Municipal</option><option>Organization</option></select></label><label className="block text-sm font-semibold">Region / constituency<input required value={newElection.region} onChange={e=>setNewElection({...newElection,region:e.target.value})} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal" placeholder="e.g. Hyderabad"/></label><div className="grid grid-cols-2 gap-3"><label className="block text-sm font-semibold">Start date<input required type="date" value={newElection.start} onChange={e=>setNewElection({...newElection,start:e.target.value})} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal"/></label><label className="block text-sm font-semibold">End date<input required type="date" value={newElection.end} onChange={e=>setNewElection({...newElection,end:e.target.value})} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal"/></label></div><button className="w-full rounded-xl bg-blue-700 py-3 font-bold text-white">Create demo election</button></form></div></div>}
    {showVote&&<div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4"><div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-center justify-between"><h3 className="text-xl font-bold">Confirm demo selection</h3><button onClick={()=>setShowVote(false)} className="rounded-lg p-2 hover:bg-slate-100"><X/></button></div><p className="mt-3 text-sm text-slate-500">You selected:</p><div className="mt-4 rounded-xl bg-blue-50 p-4">{(()=>{const c=candidates.find(x=>x.id===selectedCandidate);return <div className="flex items-center gap-3"><span className="text-3xl">{c?.symbol}</span><div><div className="font-bold text-slate-900">{c?.name}</div><div className="text-xs text-slate-500">{c?.party}</div></div></div>})()}</div><p className="mt-4 text-xs leading-5 text-amber-700">This action only changes local demo UI state. It does not submit a legally valid vote.</p><div className="mt-5 flex gap-3"><button onClick={()=>setShowVote(false)} className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold">Go back</button><button onClick={castVote} className="flex-1 rounded-xl bg-blue-700 py-3 text-sm font-bold text-white">Confirm demo vote</button></div></div></div>}
  </div>
}