import { useEffect, useState } from 'react'
import { supabase, type Profile } from './lib/supabase'
import AuthScreen from './components/AuthScreen'
import PublicLanding from './components/PublicLanding'
import AdminDashboard from './components/AdminDashboard'
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, CalendarDays,
  ChevronDown, CircleHelp, Dumbbell, LayoutDashboard, Menu,
  MessageCircle, MoreHorizontal, Plus, Search, Settings, Sparkles, Target,
  TrendingUp, Users, X, Zap
} from 'lucide-react'

type NavItem = { label: string; icon: typeof LayoutDashboard }

const navItems: NavItem[] = [
  { label: 'Visão geral', icon: LayoutDashboard },
  { label: 'Alunos', icon: Users },
  { label: 'Treinos', icon: Dumbbell },
  { label: 'Agenda', icon: CalendarDays },
  { label: 'Evolução', icon: TrendingUp },
]

const students = [
  { initials: 'MC', name: 'Mariana Costa', focus: 'Hipertrofia', status: 'Em dia', color: 'violet', progress: 78 },
  { initials: 'RL', name: 'Rafael Lima', focus: 'Condicionamento', status: 'Em dia', color: 'blue', progress: 64 },
  { initials: 'AF', name: 'Ana Ferreira', focus: 'Emagrecimento', status: 'Atenção', color: 'orange', progress: 52 },
  { initials: 'GB', name: 'Gabriel Barros', focus: 'Força', status: 'Em dia', color: 'green', progress: 86 },
]

function TrainerDashboard({ profile, onSignOut }: { profile: Profile; onSignOut: () => void }) {
  const [active, setActive] = useState('Visão geral')
  const [menuOpen, setMenuOpen] = useState(false)
  const [showAll, setShowAll] = useState(false)

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Activity size={21} strokeWidth={2.8} /></div>
          <div><strong>PERSONAL<span>FIT</span></strong><small>TRAINING PLATFORM</small></div>
          <button className="icon-button mobile-close" onClick={() => setMenuOpen(false)} aria-label="Fechar menu"><X size={19} /></button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switch">
          <div className="workspace-avatar">PF</div>
          <span><strong>Meu espaço</strong><small>Plano profissional</small></span>
          <ChevronDown size={16} className="muted-icon" />
        </button>

        <div className="nav-label">MENU PRINCIPAL</div>
        <nav className="main-nav">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => { setActive(label); setMenuOpen(false) }}>
              <Icon size={18} /><span>{label}</span>{label === 'Alunos' && <span className="nav-count">24</span>}
            </button>
          ))}
        </nav>

        <div className="nav-label tools-label">FERRAMENTAS</div>
        <nav className="main-nav">
          <button className="nav-item" onClick={() => setActive('Mensagens')}><MessageCircle size={18} /><span>Mensagens</span><i className="notification-dot" /></button>
          <button className="nav-item" onClick={() => setActive('Configurações')}><Settings size={18} /><span>Configurações</span></button>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={17} /></div><strong>Precisa de ajuda?</strong><p>Estamos aqui para ajudar você a evoluir.</p><button>Central de ajuda <ArrowRight size={14} /></button></div>
          <button className="profile-mini" onClick={onSignOut} title="Sair da conta"><div className="profile-photo">{profile.full_name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpperCase() || "PF"}</div><span><strong>{profile.full_name || "Personal"}</strong><small>Sair da conta</small></span><MoreHorizontal size={19} /></button>
        </div>
      </aside>

      {menuOpen && <button className="scrim" aria-label="Fechar menu" onClick={() => setMenuOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Abrir menu"><Menu size={21} /></button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div>
          </div>
          <div className="topbar-actions">
            <label className="search-box"><Search size={17} /><input placeholder="Buscar aluno, treino..." /><kbd>⌘ K</kbd></label>
            <button className="icon-button notification-button" aria-label="Notificações"><Bell size={19} /><i /></button>
            <div className="top-divider" />
            <button className="top-profile"><div className="profile-photo">{profile.full_name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpperCase() || "PF"}</div><ChevronDown size={15} /></button>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div><div className="eyebrow"><span className="live-dot" /> GESTÃO DE TREINAMENTO</div><h1>Olá, {profile.full_name.split(' ')[0] || 'Personal'} <span>👋</span></h1><p>A consistência de hoje constrói os resultados de amanhã.</p></div>
            <button className="primary-button" onClick={() => setActive('Novo aluno')}><Plus size={18} /> Adicionar aluno</button>
          </section>

          <section className="highlight-banner">
            <div className="banner-glow" />
            <div className="banner-copy"><div className="banner-tag"><Sparkles size={13} /> SEU ESPAÇO DE EVOLUÇÃO</div><h2>Treine pessoas.<br /><span>Transforme resultados.</span></h2><p>Organize sua rotina, acompanhe cada conquista e leve seu trabalho a um novo nível.</p><button onClick={() => setActive('Treinos')}>Explorar plataforma <ArrowRight size={16} /></button></div>
            <div className="banner-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-ring"><Dumbbell size={76} strokeWidth={1.2} /></div><div className="floating-stat stat-top"><TrendingUp size={16} /><span>+18,6%<small>EVOLUÇÃO</small></span></div><div className="floating-stat stat-bottom"><Target size={16} /><span>Foco total<small>RESULTADOS</small></span></div></div>
          </section>

          <section className="section-heading"><div><span className="section-kicker">ACOMPANHAMENTO</span><h2>Visão geral</h2></div><button className="period-select">Últimos 30 dias <ChevronDown size={15} /></button></section>

          <section className="stats-grid">
            <article className="stat-card"><div className="stat-topline"><span>Total de alunos</span><span className="stat-icon"><Users size={17} /></span></div><div className="stat-number">24 <span className="trend positive"><ArrowUpRight size={14} /> 12%</span></div><div className="stat-foot">em relação ao mês passado</div><div className="mini-bars">{[32,48,38,58,44,70,54,82,66,90,72,100].map((h,i)=><i key={i} style={{height:`${h}%`}} />)}</div></article>
            <article className="stat-card"><div className="stat-topline"><span>Treinos concluídos</span><span className="stat-icon"><Dumbbell size={17} /></span></div><div className="stat-number">186 <span className="trend positive"><ArrowUpRight size={14} /> 8,4%</span></div><div className="stat-foot">neste mês</div><div className="progress-track"><i style={{width:'74%'}} /></div><div className="progress-caption"><span>Meta mensal</span><strong>74%</strong></div></article>
            <article className="stat-card"><div className="stat-topline"><span>Taxa de presença</span><span className="stat-icon"><Target size={17} /></span></div><div className="stat-number">92,8% <span className="trend positive"><ArrowUpRight size={14} /> 3,2%</span></div><div className="stat-foot">média dos seus alunos</div><div className="sparkline"><svg viewBox="0 0 220 42" preserveAspectRatio="none"><path d="M0 34 C18 29 22 31 38 25 S61 30 78 18 S104 26 121 14 S145 21 162 10 S192 18 220 3" /><path className="spark-area" d="M0 34 C18 29 22 31 38 25 S61 30 78 18 S104 26 121 14 S145 21 162 10 S192 18 220 3 L220 42 L0 42 Z" /></svg></div></article>
            <article className="stat-card"><div className="stat-topline"><span>Alunos em atenção</span><span className="stat-icon warning"><Zap size={17} /></span></div><div className="stat-number">03 <span className="trend negative"><ArrowDownRight size={14} /> 2</span></div><div className="stat-foot">precisam de acompanhamento</div><div className="attention-avatars"><span>AF</span><span>JS</span><span>LM</span><small>+0</small></div></article>
          </section>

          <section className="lower-grid">
            <article className="panel students-panel">
              <div className="panel-heading"><div><h3>Seus alunos</h3><p>Acompanhe quem está evoluindo com você.</p></div><button className="text-action" onClick={() => setShowAll(!showAll)}>{showAll ? 'Ver menos' : 'Ver todos'} <ArrowRight size={15} /></button></div>
              <div className="student-table">
                <div className="table-head"><span>ALUNO</span><span>OBJETIVO</span><span>STATUS</span><span>EVOLUÇÃO</span></div>
                {students.slice(0, showAll ? 4 : 3).map(student => <div className="student-row" key={student.name}><div className="student-name"><div className={`student-avatar ${student.color}`}>{student.initials}</div><strong>{student.name}</strong></div><span className="student-focus">{student.focus}</span><span><i className={`status-dot ${student.status === 'Atenção' ? 'orange-dot' : ''}`} />{student.status}</span><div className="student-progress"><div><i style={{width:`${student.progress}%`}} /></div><small>{student.progress}%</small></div></div>)}
              </div>
              <div className="panel-footer"><span>Mostrando {showAll ? '4' : '3'} de 24 alunos</span><button onClick={() => setShowAll(!showAll)}>Ver lista completa <ArrowRight size={14} /></button></div>
            </article>

            <article className="panel agenda-panel">
              <div className="panel-heading"><div><h3>Próximos horários</h3><p>Sua agenda de hoje.</p></div><button className="icon-button small-more" aria-label="Mais opções"><MoreHorizontal size={19} /></button></div>
              <div className="agenda-date"><span>HOJE, 28 DE DEZEMBRO</span><span className="agenda-count">4 sessões</span></div>
              <div className="agenda-list">
                <div className="agenda-item"><time>08:00</time><i className="agenda-line green-line" /><div><strong>Mariana Costa</strong><small>Treino de membros inferiores</small></div><span className="agenda-duration">50 min</span></div>
                <div className="agenda-item"><time>10:30</time><i className="agenda-line blue-line" /><div><strong>Rafael Lima</strong><small>Condicionamento físico</small></div><span className="agenda-duration">45 min</span></div>
                <div className="agenda-item"><time>14:00</time><i className="agenda-line purple-line" /><div><strong>Ana Ferreira</strong><small>Avaliação física</small></div><span className="agenda-duration">60 min</span></div>
                <div className="agenda-item"><time>17:30</time><i className="agenda-line orange-line" /><div><strong>Gabriel Barros</strong><small>Treino de força</small></div><span className="agenda-duration">50 min</span></div>
              </div>
              <button className="agenda-link" onClick={() => setActive('Agenda')}>Abrir agenda completa <ArrowRight size={15} /></button>
            </article>
          </section>

          <footer className="page-footer"><span>© 2026 PERSONAL FIT</span><span>Feito para evoluir <span className="footer-heart">♥</span></span><span>DADOS DEMONSTRATIVOS · VERSÃO 0.2.0</span></footer>
        </div>
      </main>
    </div>
  )
}

function StudentHome({ profile, onSignOut }: { profile: Profile; onSignOut: () => void }) {
  return (
    <main className="student-shell">
      <header className="student-topbar">
        <div className="auth-brand"><div className="brand-mark"><Activity size={21} /></div><div><strong>PERSONAL<span>FIT</span></strong><small>ÁREA DO ALUNO</small></div></div>
        <button className="student-signout" onClick={onSignOut}>Sair da conta</button>
      </header>
      <section className="student-welcome">
        <span className="auth-eyebrow">SUA JORNADA DE EVOLUÇÃO</span>
        <h1>Olá, {profile.full_name.split(' ')[0] || 'aluno'}! 👋</h1>
        <p>Seu espaço de treinos e acompanhamento está sendo preparado.</p>
        <div className="student-empty-card">
          <div className="student-empty-icon"><Activity size={25} /></div>
          <h2>Vamos começar?</h2>
          <p>Quando seu personal vincular sua conta, seus treinos, histórico e evolução aparecerão aqui.</p>
          <span className="student-status"><i /> Aguardando vínculo com personal</span>
        </div>
      </section>
      <footer className="auth-footer">© 2026 PERSONAL FIT <span>•</span> FEITO PARA EVOLUIR</footer>
    </main>
  )
}

function App() {
  const [session, setSession] = useState<import('@supabase/supabase-js').Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [profileError, setProfileError] = useState('')
  const [publicView, setPublicView] = useState<'landing' | 'login' | 'signup'>('landing')

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setProfileError(error.message)
      setSession(data.session)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setProfileError('')
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    let cancelled = false

    async function loadProfile() {
      if (!supabase || !session?.user) {
        setProfile(null)
        return
      }

      setLoading(true)
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, role, avatar_path, created_at, updated_at')
        .eq('id', session.user.id)
        .single()

      if (cancelled) return
      if (error) {
        setProfileError('Não foi possível carregar seu perfil. ' + error.message)
        setProfile(null)
      } else {
        setProfile(data as Profile)
        setProfileError('')
      }
      setLoading(false)
    }

    loadProfile()
    return () => { cancelled = true }
  }, [session?.user?.id])

  async function handleSignOut() {
    if (!supabase) return
    await supabase.auth.signOut()
    setProfile(null)
    setPublicView('landing')
  }

  if (!supabase) {
    return <main className="setup-screen"><div className="setup-card"><div className="brand-mark"><Activity size={22} /></div><h1>Conecte o PERSONAL FIT</h1><p>Para acessar a plataforma, configure as variáveis <code>VITE_SUPABASE_URL</code> e <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> no arquivo <code>.env.local</code>.</p><span>As chaves de serviço não devem ser usadas no navegador.</span></div></main>
  }

  if (loading) return <main className="auth-loading"><div className="loading-mark"><Activity size={24} /></div><span>Preparando seu espaço...</span></main>
  if (!session) return publicView !== 'landing'
    ? <AuthScreen initialMode={publicView} onBack={() => setPublicView('landing')} />
    : <PublicLanding onLogin={() => setPublicView('login')} onSignup={() => setPublicView('signup')} />
  if (profileError) return <main className="auth-loading"><div className="setup-card"><h2>Não foi possível abrir sua conta</h2><p>{profileError}</p><button className="auth-submit" onClick={handleSignOut}>Sair e tentar novamente</button></div></main>
  if (!profile) return <main className="auth-loading"><span>Carregando perfil...</span></main>

  if (profile.role === 'admin') return <AdminDashboard profile={profile} onSignOut={handleSignOut} />
  return profile.role === 'personal'
    ? <TrainerDashboard profile={profile} onSignOut={handleSignOut} />
    : <StudentHome profile={profile} onSignOut={handleSignOut} />
}

export default App
