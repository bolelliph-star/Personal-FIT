import { useEffect, useState } from 'react'
import { Activity, ArrowRight, ArrowUpRight, CalendarDays, Check, Download, Dumbbell, LineChart, ShieldCheck, Sparkles, Users, Zap } from 'lucide-react'

type Props = { onLogin: () => void; onSignup: () => void }

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

export default function PublicLanding({ onLogin, onSignup }: Props) {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null)

  useEffect(() => {
    const handleInstallAvailable = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as InstallPromptEvent)
    }
    const handleInstalled = () => setInstallPrompt(null)

    window.addEventListener('beforeinstallprompt', handleInstallAvailable)
    window.addEventListener('appinstalled', handleInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstallAvailable)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  async function handleInstall() {
    if (!installPrompt) return
    await installPrompt.prompt()
    await installPrompt.userChoice
    setInstallPrompt(null)
  }

  return <main className="public-site">
    <header className="public-nav">
      <a className="public-brand" href="#inicio"><span className="brand-mark"><Activity size={21}/></span><span><strong>PERSONAL<span>FIT</span></strong><small>TRAINING PLATFORM</small></span></a>
      <nav className="public-nav-links"><a href="#plataforma">Plataforma</a><a href="#para-quem">Para quem</a><a href="#recursos">Recursos</a></nav>
      <div className="public-nav-actions">{installPrompt && <button className="public-install" onClick={handleInstall}><Download size={14}/> Instalar app</button>}<button className="public-login" onClick={onLogin}>Entrar</button><button className="public-cta small" onClick={onSignup}>Começar agora <ArrowRight size={15}/></button></div>
    </header>
    <section className="public-hero" id="inicio">
      <div className="public-hero-glow"/>
      <div className="public-hero-copy">
        <div className="public-pill"><span/> MAIS ORGANIZAÇÃO. MAIS EVOLUÇÃO.</div>
        <h1>Seu trabalho.<br/>Sua evolução.<br/><em>Em um só lugar.</em></h1>
        <p>Uma plataforma para conectar personal trainers e alunos, simplificar a rotina de treinos e acompanhar cada conquista com clareza.</p>
        <div className="public-hero-actions"><button className="public-cta" onClick={onSignup}>Conhecer a plataforma <ArrowRight size={17}/></button><button className="public-secondary" onClick={onLogin}>Já tenho uma conta</button></div>
        <div className="public-trust"><ShieldCheck size={15}/> Acesso seguro · Experiência para personal e aluno</div>
      </div>
      <div className="public-preview">
        <div className="preview-window"><div className="preview-top"><div className="preview-dots"><i/><i/><i/></div><span>PERSONAL FIT <b>•</b> VISÃO GERAL</span><div className="preview-avatar">PF</div></div>
          <div className="preview-body"><div className="preview-greeting"><span>PAINEL DO PERSONAL</span><strong>Seu espaço de evolução <i>↗</i></strong><small>Organize sua rotina e acompanhe seus alunos.</small></div>
            <div className="preview-metrics"><div><span>ALUNOS ATIVOS</span><strong>24</strong><small>+12% este mês</small></div><div><span>TREINOS CONCLUÍDOS</span><strong>186</strong><small>Este mês</small></div><div><span>PRESENÇA</span><strong>92,8%</strong><small>Últimos 30 dias</small></div></div>
            <div className="preview-lower"><div className="preview-chart"><div><b>Ritmo de evolução</b><small>Atividade semanal</small></div><svg viewBox="0 0 300 90" preserveAspectRatio="none"><path d="M0 72 C35 68 36 45 72 54 S110 66 145 35 S188 49 220 24 S265 37 300 8" fill="none" stroke="#c5f36b" strokeWidth="3" strokeLinecap="round"/><path d="M0 72 C35 68 36 45 72 54 S110 66 145 35 S188 49 220 24 S265 37 300 8 L300 90 L0 90Z" fill="#c5f36b" opacity=".08"/></svg></div>
              <div className="preview-tasks"><b>Próximos treinos</b><span><i/> 08:00 <strong>Mariana Costa</strong></span><span><i/> 10:30 <strong>Rafael Lima</strong></span><span><i/> 14:00 <strong>Ana Ferreira</strong></span></div></div>
            <div className="preview-foot"><span><i/> SISTEMA EM FUNCIONAMENTO</span><small>DEMONSTRAÇÃO ILUSTRATIVA</small></div>
          </div>
        </div><div className="preview-float"><span><Zap size={16}/></span><div><b>Foco no que importa</b><small>Menos tarefas manuais.</small></div></div>
      </div>
      <div className="public-hero-bottom"><span>GESTÃO INTELIGENTE</span><span>ROTINA ORGANIZADA</span><span>RESULTADOS ACOMPANHADOS</span></div>
    </section>
    <section className="public-intro" id="plataforma"><div className="public-section-kicker">UMA PLATAFORMA. DUAS EXPERIÊNCIAS.</div><h2>Treinar é pessoal.<br/><em>Gerenciar pode ser simples.</em></h2><p>O PERSONAL FIT aproxima quem prescreve e quem treina, com ferramentas pensadas para cada etapa da jornada.</p></section>
    <section className="public-audience" id="para-quem">
      <article className="audience-card"><div className="audience-icon"><Users size={22}/></div><span>PARA PERSONAL TRAINERS</span><h3>Mais tempo para cuidar dos seus alunos.</h3><p>Centralize sua operação, organize sua agenda e acompanhe a evolução da sua carteira em um só painel.</p><ul><li><Check size={15}/> Gestão de alunos e vínculos</li><li><Check size={15}/> Organização de treinos e agenda</li><li><Check size={15}/> Acompanhamento de evolução</li></ul><button onClick={onSignup}>Acessar como personal <ArrowUpRight size={16}/></button><div className="audience-art"><Dumbbell size={112}/></div></article>
      <article className="audience-card student"><div className="audience-icon"><Activity size={22}/></div><span>PARA ALUNOS</span><h3>Seu treino. Seu ritmo. Seu progresso.</h3><p>Tenha seu espaço para consultar os treinos, registrar conquistas e acompanhar sua jornada.</p><ul><li><Check size={15}/> Treino do dia em um só lugar</li><li><Check size={15}/> Histórico e evolução pessoal</li><li><Check size={15}/> Conexão com seu personal</li></ul><button onClick={onSignup}>Acessar como aluno <ArrowUpRight size={16}/></button><div className="audience-art"><LineChart size={112}/></div></article>
    </section>
    <section className="public-features" id="recursos"><div><div className="public-section-kicker">FEITO PARA A ROTINA REAL</div><h2>O essencial para<br/><em>evoluir com consistência.</em></h2><p>Uma base organizada para transformar processos em experiências mais simples — sem perder o foco nas pessoas.</p><button className="public-cta" onClick={onSignup}>Quero conhecer <ArrowRight size={16}/></button></div>
      <div className="feature-grid"><article><CalendarDays/><b>Agenda organizada</b><span>Visualize compromissos e sessões.</span></article><article><Dumbbell/><b>Treinos estruturados</b><span>Planeje e consulte exercícios.</span></article><article><LineChart/><b>Evolução acompanhada</b><span>Observe o progresso ao longo do tempo.</span></article><article><Sparkles/><b>Experiência simples</b><span>Informações importantes sem complicação.</span></article></div>
    </section>
    <section className="public-final"><div className="public-section-kicker">SEU PRÓXIMO PASSO COMEÇA AQUI</div><h2>Pronto para evoluir<br/><em>com mais organização?</em></h2><p>Entre na plataforma ou crie sua conta para começar.</p><div><button className="public-cta" onClick={onSignup}>Criar minha conta <ArrowRight size={17}/></button><button className="public-secondary" onClick={onLogin}>Entrar</button></div></section>
    <footer className="public-footer"><a className="public-brand" href="#inicio"><span className="brand-mark"><Activity size={19}/></span><span><strong>PERSONAL<span>FIT</span></strong><small>TRAINING PLATFORM</small></span></a><span>© 2026 PERSONAL FIT · FEITO PARA EVOLUIR</span><a href="#inicio">Voltar ao topo ↑</a></footer>
  </main>
}