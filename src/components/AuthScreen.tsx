import { useState, type FormEvent } from 'react'
import { Activity, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function AuthScreen({ onBack, initialMode = 'login' }: { onBack?: () => void; initialMode?: 'login' | 'signup' }) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase) return

    setLoading(true)
    setMessage('')
    setError('')

    try {
      if (mode === 'signup') {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: fullName.trim() } },
        })
        if (signUpError) throw signUpError

        if (data.session) {
          setMessage('Cadastro realizado! Sua conta já está conectada.')
        } else {
          setMessage('Cadastro realizado! Confira seu e-mail para confirmar a conta e depois entre.')
          setMode('login')
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })
        if (signInError) throw signInError
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível concluir. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-shell">
      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />
      <section className="auth-card">
        {onBack && <button className="auth-back" type="button" onClick={onBack}>← Voltar para o início</button>}
        <div className="auth-brand">
          <div className="brand-mark"><Activity size={22} strokeWidth={2.8} /></div>
          <div><strong>PERSONAL<span>FIT</span></strong><small>TRAINING PLATFORM</small></div>
        </div>

        <div className="auth-heading">
          <span className="auth-eyebrow">SUA EVOLUÇÃO COMEÇA AQUI</span>
          <h1>{mode === 'login' ? 'Bem-vindo de volta.' : 'Crie sua conta.'}</h1>
          <p>{mode === 'login' ? 'Entre para acompanhar sua jornada de evolução.' : 'Preencha seus dados para começar no PERSONAL FIT.'}</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <label className="auth-field">
              <span>Nome completo</span>
              <div className="auth-input-wrap"><UserRound size={17} /><input value={fullName} onChange={event => setFullName(event.target.value)} placeholder="Como podemos chamar você?" autoComplete="name" required minLength={2} /></div>
            </label>
          )}

          <label className="auth-field">
            <span>E-mail</span>
            <div className="auth-input-wrap"><Mail size={17} /><input type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="seuemail@exemplo.com" autoComplete="email" required /></div>
          </label>

          <label className="auth-field">
            <span>Senha</span>
            <div className="auth-input-wrap"><LockKeyhole size={17} /><input type={showPassword ? 'text' : 'password'} value={password} onChange={event => setPassword(event.target.value)} placeholder="Mínimo de 6 caracteres" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required minLength={6} /><button className="auth-password-toggle" type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
          </label>

          {error && <div className="auth-feedback auth-error" role="alert">{error}</div>}
          {message && <div className="auth-feedback auth-success" role="status">{message}</div>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? 'Aguarde...' : mode === 'login' ? 'Entrar na plataforma' : 'Criar minha conta'}
            {!loading && <ArrowRight size={17} />}
          </button>
        </form>

        <div className="auth-switch">
          {mode === 'login' ? 'Ainda não tem uma conta?' : 'Já tem uma conta?'}
          <button type="button" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); setMessage('') }}>{mode === 'login' ? 'Criar cadastro' : 'Fazer login'}</button>
        </div>

        <div className="auth-security"><LockKeyhole size={13} /><span>Seus dados são protegidos por autenticação segura.</span></div>
      </section>
      <footer className="auth-footer">© 2026 PERSONAL FIT <span>•</span> FEITO PARA EVOLUIR</footer>
    </main>
  )
}
