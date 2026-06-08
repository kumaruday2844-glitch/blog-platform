import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('/api/auth/login', form)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('username', res.data.username)
      toast.success('Welcome back! 👋')
      navigate('/')
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Error')
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fafafa' }}>
      <div style={{ background: '#fff', padding: '40px', borderRadius: '16px', border: '1px solid #eee', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px', color: '#E1306C' }}>Welcome Back</h2>
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px' }} />
          <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px' }} />
          <button type="submit" style={{ background: '#E1306C', color: '#fff', padding: '12px', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', fontWeight: '600' }}>Login</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '16px', color: '#555' }}>No account? <Link to="/register" style={{ color: '#E1306C' }}>Sign Up</Link></p>
      </div>
    </div>
  )
}
