import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/auth/register', form)
      toast.success('Account created! Please login')
      navigate('/login')
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Error')
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fafafa' }}>
      <div style={{ background: '#fff', padding: '40px', borderRadius: '16px', border: '1px solid #eee', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px', color: '#E1306C' }}>Create Account</h2>
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input placeholder="Username" value={form.username} onChange={e => setForm({...form, username: e.target.value})} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px' }} />
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px' }} />
          <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px' }} />
          <button type="submit" style={{ background: '#E1306C', color: '#fff', padding: '12px', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', fontWeight: '600' }}>Sign Up</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '16px', color: '#555' }}>Already have an account? <Link to="/login" style={{ color: '#E1306C' }}>Login</Link></p>
      </div>
    </div>
  )
}
