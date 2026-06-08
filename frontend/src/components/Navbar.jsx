import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const user = localStorage.getItem('username')

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    navigate('/login')
  }

  return (
    <nav style={{ background: '#fff', borderBottom: '1px solid #eee', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
      <Link to="/" style={{ fontWeight: 'bold', fontSize: '22px', textDecoration: 'none', color: '#E1306C' }}>📝 BlogApp</Link>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        {user ? (
          <>
            <span style={{ color: '#555' }}>👤 {user}</span>
            <Link to="/create" style={{ background: '#E1306C', color: '#fff', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none', fontWeight: '500' }}>+ New Post</Link>
            <button onClick={logout} style={{ background: 'none', border: '1px solid #ddd', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ textDecoration: 'none', color: '#333' }}>Login</Link>
            <Link to="/register" style={{ background: '#E1306C', color: '#fff', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none' }}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  )
}
