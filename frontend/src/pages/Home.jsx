import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Home() {
  const [posts, setPosts] = useState([])
  const token = localStorage.getItem('token')

  useEffect(() => {
    fetch('http://localhost:5000/api/posts')
      .then(r => r.json())
      .then(data => { console.log('posts:', data); setPosts(data) })
      .catch(err => console.log('error:', err))
  }, [])

  const like = async (id) => {
    if (!token) return toast.error('Login to like posts')
    const res = await fetch(`http://localhost:5000/api/posts/${id}/like`, {
      method: 'PUT', headers: { Authorization: `Bearer ${token}` }
    })
    const data = await res.json()
    setPosts(posts.map(p => p._id === id ? data : p))
  }

  return (
    <div style={{ maxWidth: '600px', margin: '32px auto', padding: '0 16px' }}>
      <h2 style={{ marginBottom: '24px', color: '#333' }}>Latest Posts</h2>
      {posts.length === 0 && <p style={{ color: '#999', textAlign: 'center' }}>Loading posts...</p>}
      {posts.map(post => (
        <div key={post._id} style={{ background: '#fff', border: '1px solid #eee', borderRadius: '16px', marginBottom: '20px', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#E1306C', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {post.author?.username?.[0]?.toUpperCase()}
            </div>
            <span style={{ fontWeight: '600', color: '#333' }}>@{post.author?.username}</span>
            <span style={{ marginLeft: 'auto', color: '#aaa', fontSize: '13px' }}>{new Date(post.createdAt).toLocaleDateString()}</span>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <h3 style={{ margin: '0 0 8px', color: '#111' }}>{post.title}</h3>
            <p style={{ color: '#555', lineHeight: '1.6', margin: '0 0 16px' }}>{post.content.slice(0, 150)}{post.content.length > 150 ? '...' : ''}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button onClick={() => like(post._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' }}>
                ❤️ <span style={{ fontSize: '14px', color: '#555' }}>{post.likes?.length || 0}</span>
              </button>
              <Link to={`/post/${post._id}`} style={{ color: '#E1306C', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>💬 View Comments</Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
