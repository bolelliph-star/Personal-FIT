import { useEffect, useMemo, useState } from 'react'
import { Activity, ArrowUpRight, Dumbbell, LogOut, Search, ShieldCheck, Users } from 'lucide-react'
import { supabase, type Profile } from '../lib/supabase'

export default function AdminDashboard({ profile, onSignOut }: { profile: Profile; onSignOut: () => void }) {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  useEffect(() => {
    let active = true
    async function load() {
      if (!supabase) return
      const result = await supabase.from('profiles').select('id, full_name, role, avatar_path, created_at, updated_at').order('created_at', { ascending: false }).limit(100)
      if (!active) return
      if (result.error) setError('Não foi possível carregar as contas: ' + result.error.message)
      else setProfiles((result.data ?? []) as Profile[])
      setLoading(false)
    }
    load()
    return () => { active = false }
  }, [])
  const counts = useMemo(() => ({
    total: profiles.length,
    trainers: profiles.filter(item => item.role === 'personal').length,
    students: profiles.filter(item => item.role === 'student').length,
    admins: profiles.filter(item => item.role === 'admin').length,
  }), [profiles])
  const filtered = profiles.filter(item => (item.full_name + ' ' + item.role).toLowerCase().includes(query.toLowerCase()))
  return <main className="admin-shell">
    <header className="admin-topbar"><a className="public-brand" href="#"><span className="brand-mark"><Activity size={20}/></span><span><strong>PERSONAL<span>FIT</span></strong><small>ADMIN CONSOLE</small></span></a><div className="admin-user"><span className="admin-shield"><ShieldCheck size={16}/></span><span><b>{profile.full_name || 'Administrador'}</b><small>Administrador da plataforma</small></span><button onClick={onSignOut} aria-label="Sair"><LogOut size={17}/></button></div></header>
    <div className="admin-content"><div className="admin-welcome"><div><div className="public-section-kicker">CENTRAL DE CONTROLE</div><h1>Painel administrativo</h1><p>Visão geral da plataforma e das contas cadastradas.</p></div><span className="admin-status"><i/> SISTEMA CONECTADO</span></div>
      <section className="admin-stats"><article><span>CONTAS CADASTRADAS</span><strong>{loading ? '—' : counts.total}</strong><small>Perfis registrados</small><Users/></article><article><span>PERSONAL TRAINERS</span><strong>{loading ? '—' : counts.trainers}</strong><small>Profissionais cadastrados</small><Dumbbell/></article><article><span>ALUNOS</span><strong>{loading ? '—' : counts.students}</strong><small>Contas de alunos</small><Activity/></article><article><span>ADMINISTRADORES</span><strong>{loading ? '—' : counts.admins}</strong><small>Acesso administrativo</small><ShieldCheck/></article></section>
      <section className="admin-panel"><div className="admin-panel-head"><div><h2>Contas da plataforma</h2><p>Últimos perfis cadastrados (máximo de 100).</p></div><label className="admin-search"><Search size={16}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar por nome ou função"/></label></div>
        {error && <div className="admin-error">{error}</div>}
        {loading ? <div className="admin-empty">Carregando contas...</div> : filtered.length === 0 ? <div className="admin-empty">Nenhuma conta encontrada.</div> : <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>USUÁRIO</th><th>TIPO DE CONTA</th><th>CADASTRO</th><th>IDENTIFICAÇÃO</th></tr></thead><tbody>{filtered.map(item => <tr key={item.id}><td><div className="admin-person"><span>{item.full_name.split(' ').map(part => part[0]).slice(0,2).join('').toUpperCase() || 'PF'}</span><b>{item.full_name || 'Nome não informado'}</b></div></td><td><span className={'role-pill ' + item.role}>{item.role === 'admin' ? 'Administrador' : item.role === 'personal' ? 'Personal' : 'Aluno'}</span></td><td>{new Date(item.created_at).toLocaleDateString('pt-BR')}</td><td><code>{item.id.slice(0,8)}…</code></td></tr>)}</tbody></table></div>}
      </section>
      <div className="admin-note"><ShieldCheck size={17}/><span>As permissões administrativas são validadas pelo Supabase. Esta tela não permite que usuários alterem a própria função.</span><a href="https://supabase.com/dashboard/project/bbwhilmkkuufhtuflnkz" target="_blank" rel="noreferrer">Abrir backend <ArrowUpRight size={14}/></a></div>
      <footer className="admin-footer">© 2026 PERSONAL FIT <span>•</span> PAINEL ADMINISTRATIVO</footer>
    </div>
  </main>
}