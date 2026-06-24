'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const ADMIN_PASSWORD = 'rq-admin-2026';

type Tab = 'dashboard' | 'leads' | 'services' | 'materials' | 'industries' | 'challenges' | 'faqs' | 'relationships' | 'content' | 'users' | 'settings';
type EntityRow = Record<string, any>;

// ═══ SHARED STYLES ═══
const card = 'bg-white border border-gray-200 rounded-2xl shadow-sm';
const inp = 'w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all placeholder:text-gray-400';
const inpSm = 'w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all placeholder:text-gray-400';
const btnP = 'bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors disabled:opacity-50';
const btnS = 'border border-gray-200 text-gray-600 hover:text-gray-800 hover:border-gray-300 text-sm px-5 py-2.5 rounded-xl transition-colors';
const lbl = 'block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5';
const pTitle = 'text-2xl font-extrabold text-gray-800';
const pSub = 'text-sm text-gray-500 mt-0.5';
const msgOk = 'mb-4 px-4 py-3 rounded-xl text-sm font-medium bg-emerald-50 text-emerald-700 border border-emerald-200';
const msgErr = 'mb-4 px-4 py-3 rounded-xl text-sm font-medium bg-red-50 text-red-600 border border-red-200';

// ═══ LOGIN ═══
export default function AdminPage() {
  const [auth, setAuth] = useState(false);
  const [user, setUser] = useState<{ id: string; email: string; name: string; role: string } | null>(null);
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('rq-admin-user');
      if (stored) { try { setUser(JSON.parse(stored)); setAuth(true); } catch { /* ignore */ } }
      else if (sessionStorage.getItem('rq-admin') === 'true') { setAuth(true); setUser({ id: 'legacy', email: '', name: 'Admin', role: 'admin' }); }
    }
  }, []);

  const login = async () => {
    setErr(''); setLoading(true);
    // Try API login first
    if (email) {
      try {
        const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password: pw }) });
        const data = await res.json();
        if (data.success) {
          setAuth(true); setUser(data.user);
          sessionStorage.setItem('rq-admin-user', JSON.stringify(data.user));
          setLoading(false); return;
        }
      } catch { /* fall through to legacy */ }
    }
    // Legacy password fallback
    if (pw === ADMIN_PASSWORD) {
      setAuth(true); setUser({ id: 'legacy', email: '', name: 'Admin', role: 'admin' });
      sessionStorage.setItem('rq-admin', 'true');
    } else { setErr('Invalid email or password'); }
    setLoading(false);
  };

  if (!auth) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className={`${card} p-10 w-full max-w-sm`}>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-white text-xl">recycling</span></div>
          <div><h1 className="font-extrabold text-gray-800 text-lg" style={{ letterSpacing: '-0.02em' }}>RQ Admin</h1><p className="text-gray-400 text-xs">Recycling Quotes CMS</p></div>
        </div>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className={`${inp} mb-3`} />
        <input type="password" placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === 'Enter' && login()} className={`${inp} mb-3`} />
        {err && <p className="text-red-500 text-xs mb-3">{err}</p>}
        <button onClick={login} disabled={loading} className={`${btnP} w-full justify-center`}>{loading ? 'Signing in...' : 'Sign In'}</button>
      </div>
    </div>
  );
  return <AdminDashboard user={user} />;
}

// ═══ ADMIN SHELL ═══
function AdminDashboard({ user }: { user: { id: string; email: string; name: string; role: string } | null }) {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [counts, setCounts] = useState<Record<string, number>>({});
  useEffect(() => {
    async function loadCounts() {
      const tables = ['services','materials','industries','challenges','locations','faqs','service_materials','service_industries','service_locations','service_challenges','leads'];
      const r: Record<string, number> = {};
      for (const t of tables) { const { count } = await supabase.from(t).select('*', { count: 'exact', head: true }); r[t] = count || 0; }
      setCounts(r);
    }
    loadCounts();
  }, []);

  const sections = [
    { heading: 'MAIN', items: [
      { id: 'dashboard' as Tab, label: 'Dashboard', icon: 'dashboard' },
      { id: 'leads' as Tab, label: 'Leads', icon: 'contact_mail', badge: counts.leads },
    ]},
    { heading: 'CONTENT', items: [
      { id: 'services' as Tab, label: 'Services', icon: 'build' },
      { id: 'materials' as Tab, label: 'Materials', icon: 'recycling' },
      { id: 'industries' as Tab, label: 'Industries', icon: 'factory' },
      { id: 'challenges' as Tab, label: 'Challenges', icon: 'psychology' },
    ]},
    { heading: 'DATA', items: [
      { id: 'faqs' as Tab, label: 'FAQs', icon: 'quiz' },
      { id: 'relationships' as Tab, label: 'Relationships', icon: 'link' },
      { id: 'content' as Tab, label: 'Page Content', icon: 'edit_document' },
      { id: 'users' as Tab, label: 'Users', icon: 'group' },
      { id: 'settings' as Tab, label: 'Settings', icon: 'settings' },
    ]},
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200 p-5 flex flex-col shrink-0">
        <div className="flex items-center gap-3 mb-8 px-1">
          <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-white text-lg">recycling</span></div>
          <div><span className="font-extrabold text-gray-800 text-sm block" style={{ letterSpacing: '-0.02em' }}>Recycling Quotes</span><span className="text-[10px] text-gray-400 font-medium">Admin Panel</span></div>
        </div>
        <nav className="flex-1 space-y-6">
          {sections.map(s => (
            <div key={s.heading}>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-2">{s.heading}</p>
              <div className="space-y-0.5">{s.items.map(item => (
                <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === item.id ? 'bg-emerald-50 text-emerald-700' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'}`}>
                  <span className={`material-symbols-outlined text-lg ${activeTab === item.id ? 'text-emerald-600' : ''}`}>{item.icon}</span>
                  {item.label}
                  {item.badge ? <span className="ml-auto text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">{item.badge}</span> : null}
                </button>
              ))}</div>
            </div>
          ))}
        </nav>
        <button onClick={() => { sessionStorage.removeItem('rq-admin'); sessionStorage.removeItem('rq-admin-user'); window.location.reload(); }} className="flex items-center gap-2.5 px-3 py-2.5 text-gray-400 hover:text-red-500 text-sm transition-colors rounded-xl hover:bg-red-50">
          <span className="material-symbols-outlined text-lg">logout</span>Sign Out
        </button>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div />
          <div className="flex items-center gap-4">
            <button onClick={() => window.open('/', '_blank')} className="text-gray-400 hover:text-gray-600" title="View live site"><span className="material-symbols-outlined text-xl">open_in_new</span></button>
            <div className="flex items-center gap-3"><span className="text-sm text-gray-500">{user?.name || 'Admin'}</span><div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center"><span className="material-symbols-outlined text-emerald-700 text-base">person</span></div></div>
          </div>
        </header>
        <main className="flex-1 p-8 overflow-auto">
          {activeTab === 'dashboard' && <DashboardTab counts={counts} />}
          {activeTab === 'leads' && <LeadsTab />}
          {activeTab === 'services' && <EntityEditor table="services" label="Services" />}
          {activeTab === 'materials' && <EntityEditor table="materials" label="Materials" />}
          {activeTab === 'industries' && <EntityEditor table="industries" label="Industries" />}
          {activeTab === 'challenges' && <EntityEditor table="challenges" label="Challenges" />}
          {activeTab === 'faqs' && <FAQEditor />}
          {activeTab === 'relationships' && <RelationshipManager />}
          {activeTab === 'content' && <ContentTab />}
          {activeTab === 'users' && <UsersTab />}
          {activeTab === 'settings' && <SettingsTab />}
        </main>
      </div>
    </div>
  );
}

// ═══ DASHBOARD ═══
function DashboardTab({ counts }: { counts: Record<string, number> }) {
  const statCards = [
    { label: 'Leads', count: counts.leads, icon: 'contact_mail', color: 'bg-amber-50 text-amber-600' },
    { label: 'Services', count: counts.services, icon: 'build', color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Materials', count: counts.materials, icon: 'recycling', color: 'bg-blue-50 text-blue-600' },
    { label: 'Industries', count: counts.industries, icon: 'factory', color: 'bg-orange-50 text-orange-600' },
    { label: 'Challenges', count: counts.challenges, icon: 'psychology', color: 'bg-violet-50 text-violet-600' },
  ];
  const relCards = [
    { label: 'Locations', count: counts.locations },{ label: 'FAQs', count: counts.faqs },
    { label: 'Svc↔Mat', count: counts.service_materials },{ label: 'Svc↔Ind', count: counts.service_industries },
    { label: 'Svc↔Loc', count: counts.service_locations },{ label: 'Svc↔Chal', count: counts.service_challenges },
  ];
  return (
    <div>
      <h1 className={pTitle}>Dashboard</h1><p className={pSub}>RecyclingQuotes.com content overview</p>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mt-8">
        {statCards.map(c => (<div key={c.label} className={card + ' p-5'}><div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${c.color}`}><span className="material-symbols-outlined text-xl">{c.icon}</span></div><div className="text-3xl font-extrabold text-gray-800" style={{ letterSpacing: '-0.03em' }}>{c.count ?? '—'}</div><div className="text-xs text-gray-400 font-medium mt-1">{c.label}</div></div>))}
      </div>
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 mt-4">
        {relCards.map(c => (<div key={c.label} className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3"><div className="text-lg font-bold text-gray-700">{c.count ?? '—'}</div><div className="text-[11px] text-gray-400">{c.label}</div></div>))}
      </div>
      <div className={`${card} p-6 mt-8`}>
        <h2 className="font-bold text-gray-800 text-sm mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Revalidate Pages', icon: 'refresh', action: async () => { await fetch('/api/revalidate?secret=rq-revalidate-2026&path=/'); alert('Revalidation triggered'); } },
            { label: 'View Live Site', icon: 'open_in_new', action: () => window.open('/', '_blank') },
            { label: 'Supabase Studio', icon: 'database', action: () => window.open('https://supabase.com/dashboard/project/eijqznbhflwbvtpisidy', '_blank') },
            { label: 'Vercel Dashboard', icon: 'cloud', action: () => window.open('https://vercel.com', '_blank') },
          ].map(a => (<button key={a.label} onClick={a.action} className="flex items-center gap-2.5 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-500 hover:text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all text-sm"><span className="material-symbols-outlined text-base">{a.icon}</span>{a.label}</button>))}
        </div>
      </div>
    </div>
  );
}

// ═══ LEADS ═══
function LeadsTab() {
  const [leads, setLeads] = useState<EntityRow[]>([]); const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all'|'new'|'contacted'|'qualified'|'closed'>('all');
  const [formFilter, setFormFilter] = useState<'all'|'quote'|'contact'>('all');
  const [expandedId, setExpandedId] = useState<string|null>(null);
  const loadLeads = useCallback(async () => { setLoading(true); let q = supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(100); if (filter !== 'all') q = q.eq('status', filter); if (formFilter !== 'all') q = q.eq('form_type', formFilter); const { data } = await q; setLeads(data || []); setLoading(false); }, [filter, formFilter]);
  useEffect(() => { loadLeads(); }, [loadLeads]);
  const updateStatus = async (id: string, status: string) => { await supabase.from('leads').update({ status }).eq('id', id); setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l)); };
  const deleteLead = async (id: string) => { if (!confirm('Delete this lead permanently?')) return; await supabase.from('leads').delete().eq('id', id); setLeads(prev => prev.filter(l => l.id !== id)); };
  const ss: Record<string, string> = { new: 'bg-blue-50 text-blue-600 border-blue-200', contacted: 'bg-amber-50 text-amber-600 border-amber-200', qualified: 'bg-emerald-50 text-emerald-600 border-emerald-200', closed: 'bg-gray-100 text-gray-500 border-gray-200' };
  const newCount = leads.filter(l => l.status === 'new').length;
  const FB = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (<button onClick={onClick} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${active ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'text-gray-400 hover:text-gray-600 border border-transparent'}`}>{children}</button>);
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className={pTitle}>Leads{newCount > 0 && <span className="ml-3 text-sm font-bold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full">{newCount} new</span>}</h1><p className={pSub}>Quote requests and contact form submissions</p></div>
        <button onClick={loadLeads} className={btnS + ' flex items-center gap-1.5'}><span className="material-symbols-outlined text-base">refresh</span>Refresh</button>
      </div>
      <div className="flex items-center gap-4 mb-6">
        <div className="flex gap-1"><span className="text-gray-400 text-xs font-semibold mr-1 self-center">Status:</span>
          {(['all','new','contacted','qualified','closed'] as const).map(f => <FB key={f} active={filter===f} onClick={() => setFilter(f)}>{f==='all'?'All':f}</FB>)}</div>
        <div className="w-px h-5 bg-gray-200" />
        <div className="flex gap-1"><span className="text-gray-400 text-xs font-semibold mr-1 self-center">Form:</span>
          {(['all','quote','contact'] as const).map(f => <FB key={f} active={formFilter===f} onClick={() => setFormFilter(f)}>{f==='all'?'All':f==='quote'?'Quotes':'Contact'}</FB>)}</div>
      </div>
      {loading ? <div className="text-gray-400 text-sm py-12 text-center">Loading...</div>
      : leads.length === 0 ? <div className={`${card} py-16 text-center`}><span className="material-symbols-outlined text-4xl text-gray-300 block mb-2">inbox</span><p className="text-gray-400 text-sm">{filter==='all'?"No leads yet.":"No "+filter+" leads."}</p></div>
      : <div className={`${card} overflow-hidden`}>
          <table className="w-full text-sm"><thead><tr className="border-b border-gray-100">
            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Name</th>
            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Contact</th>
            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Details</th>
            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Status</th>
            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Date</th>
            <th className="text-right px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Actions</th>
          </tr></thead><tbody>{leads.map(lead => (
            <tr key={lead.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group">
              <td className="px-5 py-4"><div className="font-semibold text-gray-800">{lead.first_name} {lead.last_name}</div>{lead.company && <div className="text-xs text-gray-400 mt-0.5">{lead.company}</div>}</td>
              <td className="px-5 py-4"><a href={`mailto:${lead.email}`} className="text-emerald-600 hover:underline text-xs block">{lead.email}</a><a href={`tel:${lead.phone}`} className="text-gray-500 text-xs">{lead.phone}</a></td>
              <td className="px-5 py-4"><span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-100 text-gray-500 mr-1">{lead.form_type}</span>{lead.material_type && <span className="text-xs text-gray-400">{lead.material_type}</span>}{lead.message && <button onClick={() => setExpandedId(expandedId===lead.id?null:lead.id)} className="block text-xs text-emerald-600 hover:underline mt-1">{expandedId===lead.id?'Hide':'View message'}</button>}</td>
              <td className="px-5 py-4"><select value={lead.status} onChange={e => updateStatus(lead.id, e.target.value)} className={`px-2 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${ss[lead.status]||ss.new}`}><option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="closed">Closed</option></select></td>
              <td className="px-5 py-4 text-xs text-gray-400">{new Date(lead.created_at).toLocaleDateString('en-US',{month:'short',day:'numeric'})}<div className="text-gray-300">{new Date(lead.created_at).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}</div></td>
              <td className="px-5 py-4 text-right"><div className="flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity"><a href={`mailto:${lead.email}?subject=Re: Your Recycling Quote Request`} className="text-emerald-600 hover:text-emerald-700 text-xs font-semibold">Reply</a><button onClick={() => deleteLead(lead.id)} className="text-gray-300 hover:text-red-500 text-xs font-semibold">Delete</button></div></td>
            </tr>
          ))}</tbody></table>
          {expandedId && (() => { const lead = leads.find(l => l.id === expandedId); if (!lead?.message) return null; return (<div className="px-5 py-4 bg-gray-50 border-t border-gray-100"><p className="text-xs font-semibold text-gray-400 mb-1">Message from {lead.first_name}:</p><p className="text-sm text-gray-700">{lead.message}</p>{lead.location && <p className="text-xs text-gray-400 mt-2">Location: {lead.location}</p>}{lead.service_needed && <p className="text-xs text-gray-400">Service: {lead.service_needed}</p>}{lead.source_page && <p className="text-xs text-gray-300">Source: {lead.source_page}</p>}</div>); })()}
        </div>}
    </div>
  );
}

// ═══ ENTITY EDITOR ═══
function EntityEditor({ table, label }: { table: string; label: string }) {
  const [rows, setRows] = useState<EntityRow[]>([]); const [loading, setLoading] = useState(true);
  const [showInactive, setShowInactive] = useState(false); const [editingId, setEditingId] = useState<string|null>(null);
  const [editingRow, setEditingRow] = useState<EntityRow|null>(null); const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false); const [message, setMessage] = useState('');
  const loadRows = useCallback(async () => { setLoading(true); let q = supabase.from(table).select('*').order('sort_order'); if (!showInactive) q = q.eq('is_active', true); const { data } = await q; setRows(data || []); setLoading(false); }, [table, showInactive]);
  useEffect(() => { loadRows(); }, [loadRows]);
  const startEditing = (row: EntityRow) => { setEditingId(row.id); setEditingRow({ ...row }); setIsNew(false); };
  const handleReactivate = async (id: string, name: string) => { await supabase.from(table).update({ is_active: true }).eq('id', id); setMessage(`✅ "${name}" reactivated.`); loadRows(); setTimeout(() => setMessage(''), 3000); };
  const startNew = () => {
    const d: Record<string, any> = { name: '', slug: '', h1: '', definition: '', icon: '', hero_image: '', image: '', seo_title: '', seo_description: '', is_active: true, sort_order: rows.length, page_data: { headlines: table === 'services' ? { overview:'',process:'',materials:'',challenges:'',industries:'',locations:'',results:'',faq:'',cta:'' } : table === 'challenges' ? { definition:'',whyHard:'',whyHardSub:'',approach:'',approachSub:'',industries:'',industriesSub:'',outcomes:'',faq:'',faqSub:'',cta:'',ctaSub:'' } : table === 'materials' ? { overview:'',process:'',acceptedItems:'',certifications:'',services:'',challenges:'',industries:'',cityLinks:'',faq:'',faqSubtitle:'' } : { overview:'' }, overview: [], faqs: [] } };
    if (table === 'services') { d.page_data.acceptedItems=[]; d.page_data.process=[]; d.page_data.differentiators=[]; d.page_data.certifications=[]; d.page_data.caseStudies=[]; d.category='core-recycling'; }
    if (table === 'materials') { d.page_data.acceptedItems=[]; d.page_data.process=[]; d.page_data.certifications=[]; d.page_data.subTypes=[]; d.category=''; d.depth=1; d.parent_slug=''; }
    if (table === 'industries') { d.page_data.wasteProfile=[]; d.page_data.caseStudies=[]; d.category=''; d.depth=1; }
    if (table === 'challenges') { d.page_data.consequences=[]; d.page_data.problemStats=[]; d.page_data.barriers=[]; d.page_data.approach=[]; d.page_data.outcomes=[]; d.page_data.resources=[]; d.color='green'; }
    setEditingId('new'); setEditingRow(d); setIsNew(true);
  };
  const handleSave = async (entity: Record<string, any>, pd: Record<string, any>) => {
    if (!editingId) return; setSaving(true);
    const record: Record<string, any> = {};
    const cf = ['name','h1','definition','icon','seo_title','seo_description','slug','sort_order','is_active'];
    const tf: Record<string, string[]> = { services: [...cf,'hero_image','category'], materials: [...cf,'hero_image','parent_slug','category','depth'], industries: [...cf,'image','category','depth'], challenges: [...cf,'color'] };
    for (const f of (tf[table]||cf)) { if (entity[f] !== undefined) record[f] = entity[f] || null; }
    if (!record.name) { setMessage('❌ Name is required'); setSaving(false); return; }
    if (!record.slug) record.slug = record.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (!record.definition) record.definition = ''; if (!record.h1) record.h1 = record.name;
    if (!record.seo_title) record.seo_title = record.name; if (!record.seo_description) record.seo_description = record.definition || record.name;
    if (!record.icon) record.icon = table === 'services' ? 'build' : table === 'materials' ? 'recycling' : table === 'industries' ? 'factory' : 'psychology';
    if (!record.category && (table === 'services' || table === 'materials' || table === 'industries')) record.category = 'general';
    if (table === 'challenges' && !record.color) record.color = 'green';
    if (table === 'materials' && !record.depth) record.depth = 1;
    const newPd = { ...pd }; newPd.slug = record.slug; newPd.name = record.name; newPd.h1 = record.h1;
    newPd.definition = record.definition; newPd.heroImage = record.hero_image || record.image;
    newPd.titleTag = record.seo_title; newPd.metaDescription = record.seo_description;
    record.page_data = newPd;
    let error; if (isNew) { error = (await supabase.from(table).insert(record)).error; } else { const { id, ...u } = record; error = (await supabase.from(table).update(u).eq('id', editingId)).error; }
    if (error) setMessage(`❌ Error: ${error.message}`);
    else { setMessage(isNew ? '✅ Created!' : '✅ Saved!'); setEditingId(null); setEditingRow(null); setIsNew(false); loadRows(); }
    setSaving(false); setTimeout(() => setMessage(''), 5000);
  };
  const handleDelete = async (id: string, name: string) => { if (!confirm(`Deactivate "${name}"?`)) return; await supabase.from(table).update({ is_active: false }).eq('id', id); setMessage(`✅ "${name}" deactivated.`); loadRows(); setTimeout(() => setMessage(''), 3000); };
  const handlePermanentDelete = async (id: string, name: string) => { if (!confirm(`⚠️ PERMANENTLY DELETE "${name}"?`)) return; const cn = prompt(`Type "${name}" to confirm:`); if (cn !== name) { setMessage('❌ Name did not match.'); setTimeout(() => setMessage(''), 3000); return; } const { error } = await supabase.from(table).delete().eq('id', id); if (error) setMessage(`❌ Error: ${error.message}`); else { setMessage(`🗑️ Deleted.`); loadRows(); } setTimeout(() => setMessage(''), 5000); };
  const secs = table==='services' ? ['basic','headlines','overview','accepted','process','differentiators','certifications','casestudies'] : table==='materials' ? ['basic','headlines','overview','accepted','process','certifications'] : table==='industries' ? ['basic','headlines','overview','wasteprofile','casestudies'] : table==='challenges' ? ['basic','headlines','consequences','problemstats','barriers','approach','outcomes','resources'] : ['basic','headlines'];
  const secL: Record<string, [string,string]> = { basic:['Basic Info','edit'],headlines:['Headlines','title'],overview:['Overview','article'],accepted:['Accepted Items','checklist'],process:['Process Steps','format_list_numbered'],differentiators:['Differentiators','star'],certifications:['Certifications','verified'],casestudies:['Case Studies','trending_up'],wasteprofile:['Waste Streams','delete'],consequences:['Consequences','warning'],problemstats:['Problem Stats','analytics'],barriers:['Barriers','block'],approach:['Our Approach','lightbulb'],outcomes:['Outcomes','trending_up'],resources:['Resources','link'] };
  const bfn = table==='services' ? ['name','h1','definition','hero_image','icon','seo_title','seo_description'] : table==='materials' ? ['name','h1','definition','hero_image','icon','seo_title','seo_description','parent_slug','category'] : table==='industries' ? ['name','h1','definition','image','icon','seo_title','seo_description'] : ['name','h1','definition','seo_title','seo_description'];
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className={pTitle}>{label}</h1><p className={pSub}>{rows.length} records{showInactive ? ' (incl. inactive)' : ''}</p></div>
        <div className="flex gap-3 items-center">
          <button onClick={() => setShowInactive(!showInactive)} className={`text-xs font-semibold px-3 py-2 rounded-lg border ${showInactive ? 'bg-amber-50 text-amber-600 border-amber-200' : 'text-gray-400 border-gray-200 hover:text-gray-600'}`}>{showInactive ? '👁 Showing inactive' : 'Show inactive'}</button>
          <button onClick={startNew} className={btnP}><span className="material-symbols-outlined text-base">add</span>New {label.replace(/s$/, '')}</button>
        </div>
      </div>
      {message && <div className={message.startsWith('✅')||message.startsWith('🗑') ? msgOk : msgErr}>{message}</div>}
      {editingRow && <EditPanel key={editingId} initialEntity={editingRow} initialPd={editingRow.page_data||{}} sections={secs} sectionLabels={secL} basicFieldNames={bfn} tableName={table} saving={saving} onSave={handleSave} onCancel={() => { setEditingId(null); setEditingRow(null); }} />}
      <div className={`${card} overflow-hidden`}>
        <table className="w-full text-sm"><thead><tr className="border-b border-gray-100">
          <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Name</th>
          <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Slug</th>
          <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">H1</th>
          <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Image</th>
          <th className="text-right px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Actions</th>
        </tr></thead><tbody>
          {loading ? <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">Loading...</td></tr>
          : rows.map(row => (
            <tr key={row.id} className={`border-b border-gray-50 hover:bg-gray-50/50 ${!row.is_active ? 'opacity-50' : ''}`}>
              <td className="px-5 py-3 font-semibold text-gray-800">{row.name}{!row.is_active && <span className="ml-2 text-[10px] bg-red-50 text-red-500 px-2 py-0.5 rounded-full font-bold">Inactive</span>}</td>
              <td className="px-5 py-3 text-gray-400 font-mono text-xs">{row.slug}</td>
              <td className="px-5 py-3 text-gray-400 text-xs max-w-[200px] truncate">{row.h1||'—'}</td>
              <td className="px-5 py-3">{(row.hero_image||row.image) ? <img src={row.hero_image||row.image} alt="" className="w-16 h-8 object-cover rounded-lg" onError={e => { (e.target as HTMLImageElement).src=''; }} /> : <span className="text-gray-300 text-xs">—</span>}</td>
              <td className="px-5 py-3 text-right"><div className="flex gap-3 justify-end">
                <button onClick={() => startEditing(row)} className="text-emerald-600 hover:text-emerald-700 text-xs font-bold">Edit</button>
                {row.is_active ? <button onClick={() => handleDelete(row.id, row.name)} className="text-gray-300 hover:text-red-500 text-xs font-bold">Deactivate</button>
                : <><button onClick={() => handleReactivate(row.id, row.name)} className="text-amber-500 text-xs font-bold">Reactivate</button><button onClick={() => handlePermanentDelete(row.id, row.name)} className="text-gray-300 hover:text-red-500 text-xs font-bold">Delete</button></>}
              </div></td>
            </tr>
          ))}
        </tbody></table>
      </div>
    </div>
  );
}

// ═══ EDIT PANEL ═══
function EditPanel({ initialEntity, initialPd, sections, sectionLabels, basicFieldNames, tableName, saving, onSave, onCancel }: {
  initialEntity: Record<string, any>; initialPd: Record<string, any>; sections: string[]; sectionLabels: Record<string, [string, string]>;
  basicFieldNames: string[]; tableName: string; saving: boolean;
  onSave: (entity: Record<string, any>, pd: Record<string, any>) => void; onCancel: () => void;
}) {
  const [tab, setTab] = useState('basic');
  const [basic, setBasic] = useState<Record<string, any>>({ ...initialEntity });
  const [pd, setPd] = useState<Record<string, any>>({ ...initialPd });
  const ub = (f: string, v: string) => setBasic(p => ({ ...p, [f]: v }));
  const sa = (field: string) => pd[field] || [];
  const saU = (field: string, i: number, v: string) => { const a = [...sa(field)]; a[i] = v; setPd(p => ({ ...p, [field]: a })); };
  const saA = (field: string) => setPd(p => ({ ...p, [field]: [...sa(field), ''] }));
  const saD = (field: string, i: number) => { const a = [...sa(field)]; a.splice(i, 1); setPd(p => ({ ...p, [field]: a })); };
  const oa = (field: string) => pd[field] || [];
  const oaU = (field: string, i: number, k: string, v: string) => { const a = [...oa(field)]; a[i] = { ...a[i], [k]: v }; setPd(p => ({ ...p, [field]: a })); };
  const oaA = (field: string, t: Record<string, string>) => setPd(p => ({ ...p, [field]: [...oa(field), { ...t }] }));
  const oaD = (field: string, i: number) => { const a = [...oa(field)]; a.splice(i, 1); setPd(p => ({ ...p, [field]: a })); };
  const hU = (k: string, v: string) => setPd(p => ({ ...p, headlines: { ...(p.headlines || {}), [k]: v } }));
  const hs = pd.hiddenSections || [];
  const ts = (sk: string) => { const c = pd.hiddenSections || []; setPd(p => ({ ...p, hiddenSections: c.includes(sk) ? c.filter((s: string) => s !== sk) : [...c, sk] })); };
  const sfm: Record<string, string> = { overview:'overview',accepted:'acceptedItems',process:'process',differentiators:'differentiators',certifications:'certifications',casestudies:'caseStudies',wasteprofile:'wasteProfile',consequences:'consequences',problemstats:'problemStats',barriers:'barriers',approach:'approach',outcomes:'outcomes',resources:'resources' };
  const allS = [...sections, 'visibility'];
  const allL: Record<string, [string, string]> = { ...sectionLabels, visibility: ['Visibility', 'visibility'] };
  const addB = (l: string, fn: () => void) => <button onClick={fn} className="text-emerald-600 text-xs font-bold flex items-center gap-1 mt-2 hover:text-emerald-700"><span className="material-symbols-outlined text-sm">add</span>{l}</button>;
  const delB = (fn: () => void) => <button onClick={fn} className="text-gray-300 hover:text-red-500 px-1"><span className="material-symbols-outlined text-base">close</span></button>;
  const StrArr = ({ field, placeholder }: { field: string; placeholder?: string }) => (
    <div className="space-y-2">{sa(field).map((v: string, i: number) => (<div key={i} className="flex gap-2"><input type="text" value={v} onChange={e => saU(field, i, e.target.value)} className={inpSm + ' flex-1'} placeholder={placeholder} />{delB(() => saD(field, i))}</div>))}{addB('Add', () => saA(field))}</div>
  );
  const StrArrTa = ({ field }: { field: string }) => (
    <div className="space-y-2">{sa(field).map((v: string, i: number) => (<div key={i} className="flex gap-2"><textarea value={v} onChange={e => saU(field, i, e.target.value)} rows={3} className={inpSm + ' flex-1 resize-none'} />{delB(() => saD(field, i))}</div>))}{addB('Add paragraph', () => saA(field))}</div>
  );
  const ObjArr = ({ field, fields, addTpl, label: lbl2 }: { field: string; fields: { key: string; placeholder: string; textarea?: boolean }[]; addTpl: Record<string, string>; label: string }) => (
    <div className="space-y-3">{oa(field).map((item: any, i: number) => (
      <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-4 space-y-2">
        <div className="flex items-center justify-between"><span className="text-xs text-gray-400 font-bold">{lbl2} {i+1}</span>{delB(() => oaD(field, i))}</div>
        {fields.map(f => f.textarea ? <textarea key={f.key} value={item[f.key]||''} onChange={e => oaU(field, i, f.key, e.target.value)} rows={2} placeholder={f.placeholder} className={inpSm + ' resize-none'} /> : <input key={f.key} type="text" value={item[f.key]||''} onChange={e => oaU(field, i, f.key, e.target.value)} placeholder={f.placeholder} className={inpSm} />)}
      </div>
    ))}{addB(`Add ${lbl2.toLowerCase()}`, () => oaA(field, addTpl))}</div>
  );
  return (
    <div className={`mb-6 ${card} overflow-hidden border-emerald-200`}>
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
        <h2 className="font-bold text-gray-800">Editing: {basic.name || 'New'}</h2>
        <div className="flex gap-3">
          {basic.slug && <button onClick={() => window.open(`/${tableName}/${basic.slug}`, '_blank')} className="text-gray-400 hover:text-emerald-600 text-xs flex items-center gap-1"><span className="material-symbols-outlined text-sm">open_in_new</span>View</button>}
          <button onClick={onCancel} className="text-gray-400 hover:text-gray-600 text-sm">✕</button>
        </div>
      </div>
      <div className="flex gap-1 px-4 pt-3 pb-0 overflow-x-auto border-b border-gray-100">
        {allS.map(s => (<button key={s} onClick={() => setTab(s)} className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium rounded-t-lg whitespace-nowrap ${tab === s ? 'bg-white text-emerald-700 border-t-2 border-x border-gray-200 border-t-emerald-500 -mb-px' : 'text-gray-400 hover:text-gray-600'}`}><span className="material-symbols-outlined text-sm">{allL[s]?.[1]||'edit'}</span>{allL[s]?.[0]||s}</button>))}
      </div>
      <div className="p-6 max-h-[60vh] overflow-y-auto">
        {tab === 'basic' && <div className="space-y-4">
          {(basic.hero_image||basic.image) && <div className="rounded-xl overflow-hidden h-32 mb-2"><img src={basic.hero_image||basic.image} alt="" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display='none'; }} /></div>}
          {basicFieldNames.map(f => (<div key={f}><label className={lbl}>{f.replace(/_/g, ' ')}</label>{f==='definition'||f==='seo_description' ? <textarea value={basic[f]||''} onChange={e => ub(f, e.target.value)} rows={f==='definition'?4:2} className={inp + ' resize-none'} /> : <input type="text" value={basic[f]||''} onChange={e => ub(f, e.target.value)} className={inp} />}</div>))}
        </div>}
        {tab === 'headlines' && <div className="space-y-3">{Object.keys(pd.headlines||{}).length===0 && <p className="text-gray-400 text-xs">No headlines.</p>}{Object.keys(pd.headlines||{}).map(k => (<div key={k}><label className="block text-[10px] text-gray-400 mb-0.5 uppercase tracking-wider font-semibold">{k.replace(/([A-Z])/g, ' $1').trim()}</label><input type="text" value={(pd.headlines||{})[k]||''} onChange={e => hU(k, e.target.value)} className={inpSm} /></div>))}</div>}
        {tab === 'overview' && <div><p className="text-gray-400 text-xs mb-3">Overview paragraphs.</p><StrArrTa field="overview" /></div>}
        {tab === 'accepted' && <div><p className="text-gray-400 text-xs mb-3">Accepted items.</p><StrArr field="acceptedItems" /></div>}
        {tab === 'process' && <div><p className="text-gray-400 text-xs mb-3">Steps.</p><ObjArr field="process" fields={[{key:'title',placeholder:'Title'},{key:'description',placeholder:'Description',textarea:true}]} addTpl={{title:'',description:''}} label="Step" /></div>}
        {tab === 'differentiators' && <div><p className="text-gray-400 text-xs mb-3">Differentiators.</p><StrArr field="differentiators" /></div>}
        {tab === 'certifications' && <div><p className="text-gray-400 text-xs mb-3">Certifications.</p><StrArr field="certifications" /></div>}
        {tab === 'casestudies' && <div><p className="text-gray-400 text-xs mb-3">Case studies.</p><ObjArr field="caseStudies" fields={[{key:'title',placeholder:'Title'},{key:'metric',placeholder:'Metric'}]} addTpl={{title:'',metric:''}} label="Case" /></div>}
        {tab === 'wasteprofile' && <div><p className="text-gray-400 text-xs mb-3">Waste streams.</p><StrArr field="wasteProfile" placeholder="e.g. Cardboard from shipping" /></div>}
        {tab === 'consequences' && <div><p className="text-gray-400 text-xs mb-3">Consequences.</p><StrArr field="consequences" /></div>}
        {tab === 'problemstats' && <div><p className="text-gray-400 text-xs mb-3">Statistics.</p><ObjArr field="problemStats" fields={[{key:'stat',placeholder:'Statistic'},{key:'source',placeholder:'Source'}]} addTpl={{stat:'',source:''}} label="Stat" /></div>}
        {tab === 'barriers' && <div><p className="text-gray-400 text-xs mb-3">Barriers.</p><ObjArr field="barriers" fields={[{key:'title',placeholder:'Title'},{key:'description',placeholder:'Description',textarea:true}]} addTpl={{title:'',description:''}} label="Barrier" /></div>}
        {tab === 'approach' && <div><p className="text-gray-400 text-xs mb-3">Our approach.</p><StrArrTa field="approach" /></div>}
        {tab === 'outcomes' && <div><p className="text-gray-400 text-xs mb-3">Outcomes.</p><ObjArr field="outcomes" fields={[{key:'metric',placeholder:'e.g. 95% diversion'},{key:'description',placeholder:'Description'}]} addTpl={{metric:'',description:''}} label="Outcome" /></div>}
        {tab === 'resources' && <div><p className="text-gray-400 text-xs mb-3">Resources.</p><ObjArr field="resources" fields={[{key:'title',placeholder:'Title'},{key:'href',placeholder:'/services/...'},{key:'type',placeholder:'Service, Guide'}]} addTpl={{title:'',href:'',type:''}} label="Resource" /></div>}
        {tab === 'visibility' && <div><p className="text-gray-400 text-xs mb-4">Toggle sections on/off.</p><div className="space-y-2">
          {sections.filter((s: string) => s !== 'basic' && s !== 'headlines').map((s: string) => { const fn = sfm[s]||s; const ih = hs.includes(fn); return (
            <div key={s} className={`flex items-center justify-between px-4 py-3 rounded-xl border ${ih ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-100'}`}>
              <div className="flex items-center gap-2.5"><span className={`material-symbols-outlined text-base ${ih?'text-gray-300':'text-emerald-500'}`}>{allL[s]?.[1]||'edit'}</span><span className={`text-sm font-medium ${ih?'text-gray-400 line-through':'text-gray-700'}`}>{allL[s]?.[0]||s}</span></div>
              <button onClick={() => ts(fn)} className={`px-3 py-1 rounded-lg text-xs font-bold ${ih?'bg-red-100 text-red-500':'bg-emerald-50 text-emerald-600'}`}>{ih?'Hidden':'Visible'}</button>
            </div>); })}
        </div></div>}
      </div>
      <div className="flex gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
        <button onClick={() => onSave(basic, pd)} disabled={saving} className={btnP}>{saving ? 'Saving...' : 'Save All Changes'}</button>
        <button onClick={onCancel} className={btnS}>Cancel</button>
      </div>
    </div>
  );
}

// ═══ FAQ EDITOR ═══
function FAQEditor() {
  const [faqs, setFaqs] = useState<any[]>([]); const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(''); const [typeFilter, setTypeFilter] = useState('all');
  const [editing, setEditing] = useState<any|null>(null); const [saving, setSaving] = useState(false); const [message, setMessage] = useState('');
  const loadFaqs = useCallback(async () => { setLoading(true); let q = supabase.from('faqs').select('*').eq('is_active', true).order('page_type').order('page_slug').order('sort_order'); if (typeFilter !== 'all') q = q.eq('page_type', typeFilter); const { data } = await q; setFaqs(data || []); setLoading(false); }, [typeFilter]);
  useEffect(() => { loadFaqs(); }, [loadFaqs]);
  const filtered = filter ? faqs.filter(f => f.question.toLowerCase().includes(filter.toLowerCase()) || f.page_slug.includes(filter.toLowerCase())) : faqs;
  const handleSave = async () => { if (!editing) return; setSaving(true); const { id, ...fields } = editing; if (id) await supabase.from('faqs').update({ question: fields.question, answer: fields.answer }).eq('id', id); else await supabase.from('faqs').insert(fields); setMessage('✅ FAQ saved!'); setEditing(null); loadFaqs(); setSaving(false); setTimeout(() => setMessage(''), 3000); };
  const handleDelete = async (id: string) => { if (!confirm('Delete this FAQ?')) return; await supabase.from('faqs').update({ is_active: false }).eq('id', id); loadFaqs(); };
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className={pTitle}>FAQs</h1><p className={pSub}>{faqs.length} questions</p></div>
        <button onClick={() => setEditing({ question:'', answer:'', page_type:'service', page_slug:'', sort_order:0, is_active:true })} className={btnP}><span className="material-symbols-outlined text-base">add</span>Add FAQ</button>
      </div>
      {message && <div className={msgOk}>{message}</div>}
      <div className="flex gap-3 mb-5">
        <input type="text" placeholder="Search questions..." value={filter} onChange={e => setFilter(e.target.value)} className={inp + ' flex-1'} />
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className={inp + ' w-auto'}><option value="all">All types</option><option value="service">Services</option><option value="material">Materials</option><option value="material-leaf">Material Leaves</option><option value="industry">Industries</option><option value="challenge">Challenges</option></select>
      </div>
      {editing && (<div className={`mb-5 ${card} border-emerald-200 p-6 space-y-4`}><h2 className="font-bold text-gray-800">{editing.id?'Edit FAQ':'New FAQ'}</h2>
        <div className="grid grid-cols-2 gap-3"><div><label className={lbl}>Page type</label><select value={editing.page_type} onChange={e => setEditing({...editing, page_type:e.target.value})} className={inp}><option value="service">Service</option><option value="material">Material</option><option value="material-leaf">Material Leaf</option><option value="industry">Industry</option><option value="challenge">Challenge</option></select></div>
        <div><label className={lbl}>Page slug</label><input type="text" value={editing.page_slug} onChange={e => setEditing({...editing, page_slug:e.target.value})} className={inp} placeholder="e.g. scrap-metal-recycling" /></div></div>
        <div><label className={lbl}>Question</label><input type="text" value={editing.question} onChange={e => setEditing({...editing, question:e.target.value})} className={inp} /></div>
        <div><label className={lbl}>Answer</label><textarea value={editing.answer} onChange={e => setEditing({...editing, answer:e.target.value})} rows={4} className={inp + ' resize-none'} /></div>
        <div className="flex gap-3"><button onClick={handleSave} disabled={saving} className={btnP}>{saving?'Saving...':'Save'}</button><button onClick={() => setEditing(null)} className={btnS}>Cancel</button></div>
      </div>)}
      <div className="space-y-2">{loading ? <p className="text-gray-400 text-sm py-8 text-center">Loading...</p> : filtered.map(faq => (
        <div key={faq.id} className={`${card} px-5 py-4 hover:shadow-md transition-shadow`}><div className="flex items-start justify-between gap-4"><div className="min-w-0 flex-1"><div className="flex items-center gap-2 mb-1.5"><span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600">{faq.page_type}</span><span className="text-[10px] text-gray-300 font-mono">{faq.page_slug}</span></div><p className="text-gray-800 text-sm font-medium mb-1">{faq.question}</p><p className="text-gray-400 text-xs line-clamp-2">{faq.answer}</p></div>
        <div className="flex gap-2 shrink-0"><button onClick={() => setEditing({...faq})} className="text-emerald-600 text-xs font-bold">Edit</button><button onClick={() => handleDelete(faq.id)} className="text-gray-300 hover:text-red-500 text-xs font-bold">Delete</button></div></div></div>
      ))}</div>
    </div>
  );
}

// ═══ RELATIONSHIP MANAGER ═══
function RelationshipManager() {
  const [jt, setJt] = useState<'service_materials'|'service_industries'|'service_locations'|'service_challenges'>('service_materials');
  const [ss, setSs] = useState(''); const [rows, setRows] = useState<any[]>([]); const [svcs, setSvcs] = useState<any[]>([]); const [tgts, setTgts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false); const [adding, setAdding] = useState(false); const [nr, setNr] = useState<Record<string,string>>({ target_slug:'', description:'' }); const [msg, setMsg] = useState('');
  const cfg: Record<string, { tt: string; sc: string; tc: string; tl: string; ha: boolean }> = { service_materials:{tt:'materials',sc:'service_slug',tc:'material_slug',tl:'Material',ha:true}, service_industries:{tt:'industries',sc:'service_slug',tc:'industry_slug',tl:'Industry',ha:true}, service_locations:{tt:'locations',sc:'service_slug',tc:'location_slug',tl:'Location',ha:true}, service_challenges:{tt:'challenges',sc:'service_slug',tc:'challenge_slug',tl:'Challenge',ha:false} };
  const c = cfg[jt];
  useEffect(() => { supabase.from('services').select('slug,name').eq('is_active',true).order('name').then(({data}) => setSvcs(data||[])); }, []);
  useEffect(() => { supabase.from(c.tt).select('slug,name').eq('is_active',true).order('name').then(({data}) => setTgts(data||[])); }, [c.tt]);
  useEffect(() => { if (!ss) { setRows([]); return; } setLoading(true); supabase.from(jt).select(`*, target:${c.tt}!${c.tc}(name)`).eq(c.sc, ss).then(({data}) => { setRows(data||[]); setLoading(false); }); }, [ss, jt, c]);
  const handleAdd = async () => { if (!nr.target_slug||!ss) return; const rec: Record<string,any> = { [c.sc]:ss, [c.tc]:nr.target_slug }; if (jt!=='service_locations') rec.description = nr.description||null; if (c.ha) rec.is_approved = true; const {error} = await supabase.from(jt).insert(rec); if (error) setMsg(`❌ ${error.message}`); else { setMsg('✅ Added!'); setNr({target_slug:'',description:''}); setAdding(false); setLoading(true); supabase.from(jt).select(`*, target:${c.tt}!${c.tc}(name)`).eq(c.sc, ss).then(({data}) => { setRows(data||[]); setLoading(false); }); } setTimeout(() => setMsg(''), 3000); };
  const handleDel = async (id: string) => { if (!confirm('Remove?')) return; await supabase.from(jt).delete().eq('id', id); setRows(prev => prev.filter(r => r.id !== id)); };
  return (
    <div>
      <h1 className={pTitle + ' mb-6'}>Relationships</h1>
      <div className="flex gap-2 mb-6 flex-wrap">{Object.keys(cfg).map(k => (<button key={k} onClick={() => { setJt(k as any); setSs(''); setRows([]); }} className={`px-4 py-2 rounded-xl text-sm font-medium border ${jt===k ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-gray-400 border-gray-200 hover:text-gray-600'}`}>{k.replace('service_','Svc ↔ ').replace('_',' ')}</button>))}</div>
      <div className="mb-6"><label className={lbl}>Select a service</label><select value={ss} onChange={e => setSs(e.target.value)} className={inp + ' max-w-sm'}><option value="">Choose...</option>{svcs.map((s: any) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</select></div>
      {msg && <div className={msg.startsWith('✅') ? msgOk : msgErr}>{msg}</div>}
      {ss ? (<>
        <div className="mb-5 flex items-center justify-between"><p className="text-gray-500 text-sm"><span className="text-gray-800 font-bold">{svcs.find((s:any) => s.slug===ss)?.name}</span> has <span className="text-emerald-600 font-bold">{rows.length}</span> {c.tl.toLowerCase()}s</p><button onClick={() => setAdding(true)} className={btnP}><span className="material-symbols-outlined text-base">add</span>Add {c.tl}</button></div>
        {adding && (<div className={`mb-5 ${card} border-emerald-200 p-5 space-y-3`}><div><label className={lbl}>{c.tl}</label><select value={nr.target_slug} onChange={e => setNr({...nr, target_slug:e.target.value})} className={inp}><option value="">Select...</option>{tgts.map((t:any) => <option key={t.slug} value={t.slug}>{t.name}</option>)}</select></div>
          {jt!=='service_locations' && <div><label className={lbl}>Description</label><input type="text" value={nr.description} onChange={e => setNr({...nr, description:e.target.value})} className={inp} placeholder="Context" /></div>}
          <div className="flex gap-3"><button onClick={handleAdd} className={btnP}>Add</button><button onClick={() => setAdding(false)} className={btnS}>Cancel</button></div></div>)}
        <div className={`${card} overflow-hidden`}><table className="w-full text-sm"><thead><tr className="border-b border-gray-100"><th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">{c.tl}</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Description</th><th className="text-right px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Actions</th></tr></thead><tbody>
          {loading ? <tr><td colSpan={3} className="text-center text-gray-400 py-8">Loading...</td></tr> : rows.length===0 ? <tr><td colSpan={3} className="text-center text-gray-400 py-8">No {c.tl.toLowerCase()}s linked.</td></tr> : rows.map((row:any) => (
            <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50"><td className="px-5 py-3 font-medium text-gray-800">{row.target?.name||'—'}</td><td className="px-5 py-3 text-gray-400 text-xs max-w-[400px]">{row.description||row.context||row.pain_context||'—'}</td><td className="px-5 py-3 text-right"><button onClick={() => handleDel(row.id)} className="text-gray-300 hover:text-red-500 text-xs font-bold">Remove</button></td></tr>
          ))}</tbody></table></div>
      </>) : <div className={`${card} text-center py-16`}><span className="material-symbols-outlined text-4xl text-gray-200 mb-3 block">arrow_upward</span><p className="text-gray-400 text-sm">Select a service above</p></div>}
    </div>
  );
}

// ═══ USERS ═══
function UsersTab() {
  const [users, setUsers] = useState<any[]>([]); const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false); const [message, setMessage] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'editor' });

  const loadUsers = useCallback(async () => { setLoading(true); const res = await fetch('/api/admin/users'); const data = await res.json(); setUsers(data.users || []); setLoading(false); }, []);
  useEffect(() => { loadUsers(); }, [loadUsers]);

  const handleCreate = async () => {
    if (!form.name || !form.email || !form.password) { setMessage('❌ All fields are required'); setTimeout(() => setMessage(''), 3000); return; }
    const res = await fetch('/api/admin/users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const data = await res.json();
    if (data.success) { setMessage('✅ User created!'); setForm({ name: '', email: '', password: '', role: 'editor' }); setAdding(false); loadUsers(); }
    else { setMessage(`❌ ${data.error}`); }
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDeactivate = async (id: string, name: string) => {
    if (!confirm(`Deactivate "${name}"?`)) return;
    await fetch('/api/admin/users', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    setMessage(`✅ "${name}" deactivated.`); loadUsers(); setTimeout(() => setMessage(''), 3000);
  };

  const roleColors: Record<string, string> = { admin: 'bg-violet-50 text-violet-600 border-violet-200', editor: 'bg-blue-50 text-blue-600 border-blue-200' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className={pTitle}>Users</h1><p className={pSub}>Manage admin panel access</p></div>
        <button onClick={() => setAdding(true)} className={btnP}><span className="material-symbols-outlined text-base">person_add</span>Add User</button>
      </div>
      {message && <div className={message.startsWith('✅') ? msgOk : msgErr}>{message}</div>}
      {adding && (
        <div className={`mb-6 ${card} border-emerald-200 p-6 space-y-4`}>
          <h2 className="font-bold text-gray-800">New User</h2>
          <div className="grid grid-cols-2 gap-4">
            <div><label className={lbl}>Full Name</label><input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={inp} placeholder="John Smith" /></div>
            <div><label className={lbl}>Email</label><input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={inp} placeholder="john@example.com" /></div>
            <div><label className={lbl}>Password</label><input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} className={inp} placeholder="Min 6 characters" /></div>
            <div><label className={lbl}>Role</label><select value={form.role} onChange={e => setForm({...form, role: e.target.value})} className={inp}><option value="admin">Admin</option><option value="editor">Editor</option></select></div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleCreate} className={btnP}>Create User</button>
            <button onClick={() => setAdding(false)} className={btnS}>Cancel</button>
          </div>
        </div>
      )}
      <div className={`${card} overflow-hidden`}>
        <table className="w-full text-sm"><thead><tr className="border-b border-gray-100">
          <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">User</th>
          <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Role</th>
          <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Status</th>
          <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Last Login</th>
          <th className="text-right px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Actions</th>
        </tr></thead><tbody>
          {loading ? <tr><td colSpan={5} className="text-center text-gray-400 py-8">Loading...</td></tr> : users.length === 0 ? (
            <tr><td colSpan={5} className="text-center text-gray-400 py-8">No users yet. Create the first one above.</td></tr>
          ) : users.map(u => (
            <tr key={u.id} className={`border-b border-gray-50 hover:bg-gray-50/50 ${!u.is_active ? 'opacity-50' : ''}`}>
              <td className="px-5 py-4"><div className="font-semibold text-gray-800">{u.name}</div><div className="text-xs text-gray-400">{u.email}</div></td>
              <td className="px-5 py-4"><span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border capitalize ${roleColors[u.role] || roleColors.editor}`}>{u.role}</span></td>
              <td className="px-5 py-4"><span className={`text-xs font-semibold ${u.is_active ? 'text-emerald-600' : 'text-gray-400'}`}>{u.is_active ? 'Active' : 'Inactive'}</span></td>
              <td className="px-5 py-4 text-xs text-gray-400">{u.last_login ? new Date(u.last_login).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'Never'}</td>
              <td className="px-5 py-4 text-right">{u.is_active && <button onClick={() => handleDeactivate(u.id, u.name)} className="text-gray-300 hover:text-red-500 text-xs font-bold">Deactivate</button>}</td>
            </tr>
          ))}
        </tbody></table>
      </div>
    </div>
  );
}

// ═══ PAGE CONTENT (CMS for static pages) ═══
const CONTENT_DEFAULTS: Record<string, string> = {
  home_cta_title: 'Ready to Start Recycling Smarter?',
  home_cta_subtitle: 'Get a free quote in minutes. Our team will provide you with the best recycling solutions for your business.',
  footer_tagline: 'Get quick, dependable recycling solutions for end-of-life products, materials, and business waste — with guidance you can trust.',
  about_mission_p1: 'We believe every business — regardless of size, industry, or location — should have access to certified, transparent, and affordable recycling services. Our mission is to eliminate the complexity of commercial recycling by connecting businesses with a nationwide network of vetted, certified processors who handle everything from pickup to compliance documentation.',
  about_mission_p2: 'We measure our success not in revenue, but in tons diverted from landfills, compliance certificates issued, and the sustainability goals we help our clients achieve. Since 2005, that has meant over 500,000 tons diverted, a 92% material recovery rate, and a zero-landfill commitment across our certified network.',
  ourstory_mission_p1: 'We started Recycling Quotes because we saw a disconnect: businesses wanted to recycle responsibly, but navigating the fragmented world of recycling vendors, certifications, and regulations was overwhelming. A manufacturer in Dallas shouldn\'t need a sustainability degree to recycle their scrap metal properly.',
  ourstory_mission_p2: 'Our mission has remained the same since 2005: eliminate the complexity of commercial recycling by connecting businesses with a vetted, certified network of processors who handle everything from pickup to compliance documentation. One call, one contract, complete accountability.',
  ourstory_mission_p3: 'We measure success not in revenue, but in tons diverted from landfills, compliance certificates issued, and the sustainability goals we help our clients achieve.',
  whychoose_hero_desc: 'We\'re not the only recycling company. But we are the only one with a nationwide certified network, 17 services under one contract, and documentation that satisfies every compliance framework you face.',
  founder_enabled: 'true',
  founder_heading: 'Why I Started Recycling Quotes',
  founder_name: 'Daniel Pineda',
  founder_role: 'Founder',
  founder_image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=640&h=760&fit=crop',
  founder_body: 'Twenty years ago, I watched good businesses get turned away or overcharged simply because recycling was made far more complicated than it needed to be.\n\nSo in 2005 I started Recycling Quotes with a simple promise: make responsible recycling easy, transparent, and accessible to any business.\n\nThis is still personal to me. When you call us, you\'re not just another account.',
};

type CField = { key: string; label: string; type?: 'text' | 'textarea' | 'toggle' | 'image'; help?: string };
const CONTENT_GROUPS: { heading: string; icon: string; note?: string; fields: CField[] }[] = [
  { heading: 'Homepage CTA', icon: 'home', note: 'The green call-to-action banner at the bottom of the homepage (and service/material hub pages).', fields: [
    { key: 'home_cta_title', label: 'Heading' },
    { key: 'home_cta_subtitle', label: 'Subtitle', type: 'textarea' },
  ]},
  { heading: 'Footer', icon: 'web_asset', note: 'The short paragraph under the logo in the site footer.', fields: [
    { key: 'footer_tagline', label: 'Tagline', type: 'textarea' },
  ]},
  { heading: 'Founder / Personal Section', icon: 'favorite', note: 'A personal photo + story shown on the About, Our Story, and Why Choose Us pages.', fields: [
    { key: 'founder_enabled', label: 'Show this section', type: 'toggle' },
    { key: 'founder_heading', label: 'Heading' },
    { key: 'founder_name', label: 'Name' },
    { key: 'founder_role', label: 'Role / title' },
    { key: 'founder_image', label: 'Photo URL', type: 'image', help: 'Paste an image URL. Replace the placeholder with your own photo.' },
    { key: 'founder_body', label: 'Story', type: 'textarea', help: 'Separate paragraphs with a blank line.' },
  ]},
  { heading: 'About Page', icon: 'info', note: 'The "Our Mission" paragraphs on /about.', fields: [
    { key: 'about_mission_p1', label: 'Mission — paragraph 1', type: 'textarea' },
    { key: 'about_mission_p2', label: 'Mission — paragraph 2', type: 'textarea' },
  ]},
  { heading: 'Our Story Page', icon: 'auto_stories', note: 'The intro paragraphs on /about/our-story.', fields: [
    { key: 'ourstory_mission_p1', label: 'Paragraph 1', type: 'textarea' },
    { key: 'ourstory_mission_p2', label: 'Paragraph 2', type: 'textarea' },
    { key: 'ourstory_mission_p3', label: 'Paragraph 3', type: 'textarea' },
  ]},
  { heading: 'Why Choose Us Page', icon: 'verified', note: 'The hero description on /about/why-choose-us.', fields: [
    { key: 'whychoose_hero_desc', label: 'Hero description', type: 'textarea' },
  ]},
];

function ContentTab() {
  const [cfg, setCfg] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    supabase.from('page_content').select('key, value').then(({ data, error }) => {
      const fromDb = Object.fromEntries((data || []).map((d: any) => [d.key, d.value ?? '']));
      setCfg({ ...CONTENT_DEFAULTS, ...fromDb });
      if (error) setMessage(`⚠️ Could not load content. Has the page_content table been created? (${error.message})`);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    setSaving(true); setMessage('');
    const rows = Object.entries(cfg).map(([key, value]) => ({ key, value, updated_at: new Date().toISOString() }));
    const { error } = await supabase.from('page_content').upsert(rows, { onConflict: 'key' });
    if (error) { setMessage(`❌ Save failed: ${error.message}`); setSaving(false); setTimeout(() => setMessage(''), 6000); return; }
    // Refresh the live site so edits appear immediately.
    try { await fetch('/api/revalidate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'all', secret: 'rq-revalidate-2026' }) }); } catch { /* non-fatal */ }
    setMessage('✅ Saved and published to the live site!');
    setSaving(false); setTimeout(() => setMessage(''), 4000);
  };

  const set = (k: string, v: string) => setCfg(p => ({ ...p, [k]: v }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className={pTitle}>Page Content</h1><p className={pSub}>Edit text and images on the homepage, footer, and About pages</p></div>
        <button onClick={handleSave} disabled={saving || loading} className={btnP}><span className="material-symbols-outlined text-base">save</span>{saving ? 'Saving...' : 'Save & Publish'}</button>
      </div>
      {message && <div className={message.startsWith('✅') ? msgOk : msgErr}>{message}</div>}
      {loading ? <p className="text-gray-400 text-sm py-12 text-center">Loading...</p> : (
        <div className="space-y-5 max-w-3xl">
          {CONTENT_GROUPS.map(group => (
            <div key={group.heading} className={`${card} p-6`}>
              <div className="flex items-center gap-2.5 mb-1"><span className="material-symbols-outlined text-emerald-600 text-xl">{group.icon}</span><h2 className="font-bold text-gray-800">{group.heading}</h2></div>
              {group.note && <p className="text-xs text-gray-400 mb-4">{group.note}</p>}
              <div className="space-y-4">
                {group.fields.map(f => (
                  <div key={f.key}>
                    <label className={lbl}>{f.label}</label>
                    {f.type === 'toggle' ? (
                      <button onClick={() => set(f.key, cfg[f.key] === 'true' ? 'false' : 'true')} className={`px-4 py-2 rounded-xl text-sm font-bold border ${cfg[f.key] === 'true' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-gray-50 text-gray-400 border-gray-200'}`}>
                        {cfg[f.key] === 'true' ? '● Visible on site' : '○ Hidden'}
                      </button>
                    ) : f.type === 'image' ? (
                      <div className="flex gap-4 items-start">
                        {cfg[f.key] && <img src={cfg[f.key]} alt="" className="w-20 h-24 object-cover rounded-xl border border-gray-200 shrink-0" onError={e => { (e.target as HTMLImageElement).style.opacity = '0.2'; }} />}
                        <input type="text" value={cfg[f.key] || ''} onChange={e => set(f.key, e.target.value)} className={inp} placeholder="https://..." />
                      </div>
                    ) : f.type === 'textarea' ? (
                      <textarea value={cfg[f.key] || ''} onChange={e => set(f.key, e.target.value)} rows={f.key === 'founder_body' ? 8 : 3} className={inp + ' resize-none'} />
                    ) : (
                      <input type="text" value={cfg[f.key] || ''} onChange={e => set(f.key, e.target.value)} className={inp} />
                    )}
                    {f.help && <p className="text-[11px] text-gray-400 mt-1">{f.help}</p>}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="flex justify-end">
            <button onClick={handleSave} disabled={saving} className={btnP}><span className="material-symbols-outlined text-base">save</span>{saving ? 'Saving...' : 'Save & Publish'}</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══ SETTINGS ═══
function SettingsTab() {
  const [cfg, setCfg] = useState<Record<string, string>>({}); const [loading, setLoading] = useState(true); const [saving, setSaving] = useState(false); const [message, setMessage] = useState('');
  useEffect(() => { supabase.from('site_config').select('key, value').then(({data}) => { setCfg(Object.fromEntries((data||[]).map((d:any) => [d.key, d.value]))); setLoading(false); }); }, []);
  const handleSave = async () => { setSaving(true); for (const [key, value] of Object.entries(cfg)) { await supabase.from('site_config').update({ value }).eq('key', key); } setMessage('✅ Settings saved!'); setSaving(false); setTimeout(() => setMessage(''), 3000); };
  const fields = [{key:'company_name',label:'Company Name'},{key:'phone',label:'Phone Number'},{key:'phone_href',label:'Phone Link (tel:)'},{key:'email',label:'Email'},{key:'address',label:'Address'},{key:'site_url',label:'Site URL'}];
  return (
    <div>
      <h1 className={pTitle + ' mb-6'}>Settings</h1>
      {message && <div className={msgOk}>{message}</div>}
      <div className={`${card} p-6 max-w-lg`}>
        {loading ? <p className="text-gray-400">Loading...</p> : (<div className="space-y-4">
          {fields.map(f => (<div key={f.key}><label className={lbl}>{f.label}</label><input type="text" value={cfg[f.key]||''} onChange={e => setCfg({...cfg, [f.key]:e.target.value})} className={inp} /></div>))}
          <button onClick={handleSave} disabled={saving} className={btnP + ' mt-2'}>{saving ? 'Saving...' : 'Save Settings'}</button>
        </div>)}
      </div>
    </div>
  );
}
