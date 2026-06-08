import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [text, setText] = useState('')
  const token = localStorage.getItem('token')

  useEffect(() => {
    axios.get('/api/posts').then(res => setPost(res.data.find(p => p._id === id)))
    axios.get(`/api/comments/${id}`).then(res => setComments(res.data))
  }, [id])

  const addComment = async (e) => {
    e.preventDefault()
    if (!token) return toast.error('Login to comment')
    if (!text.trim()) return
    try {
      const res = await axios.post(`/api/comments/${id}`, { text }, { headers: { Authorization: `Bearer ${token}` } })
      setComments([res.data, ...comments])
      setText('')
      toast.success('Comment added!')
    } catch {
      toast.error('Error adding comment')
    }
  }

  if (!post) return <div style={{ textAlign: 'center', padding: '60px', color: '#999' }}>Loading...</div>

  return (
    <div style={{ maxWidth: '600px', margin: '32px auto', padding: '0 16px' }}>
      <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: '16px', padding: '24px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#E1306C', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '18px' }}>
            {post.author?.username?.[0]?.toUpperCase()}
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: '600' }}>@{post.author?.username}</p>
            <p style={{ margin: 0, fontSize: '13px', color: '#aaa' }}>{new Date(post.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        <h2 style={{ margin: '0 0 12px', color: '#111' }}>{post.title}</h2>
        <p style={{ color: '#555', lineHeight: '1.7' }}>{post.content}</p>
        <p style={{ color: '#E1306C', marginTop: '12px' }}>❤️ {post.likes?.length || 0} likes</p>
      </div>

      <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: '16px', padding: '24px' }}>
        <h3 style={{ margin: '0 0 16px', color: '#333' }}>💬 Comments ({comments.length})</h3>
        <form onSubmit={addComment} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input value={text} onChange={e => setText(e.target.value)} placeholder="Add a comment..." style={{ flex: 1, padding: '10px 14px', border: '1px solid #ddd', borderRadius: '20px', fontSize: '14px', outline: 'none' }} />
          <button type="submit" style={{ background: '#E1306C', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '20px', cursor: 'pointer', fontWeight: '600' }}>Post</button>
        </form>
        {comments.length === 0 && <p style={{ color: '#aaa', textAlign: 'center' }}>No comments yet. Be first! 👇</p>}
        {comments.map(c => (
          <div key={c._id} style={{ display: 'flex', gap: '10px', marginBottom: '14px', alignItems: 'flex-start' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#833AB4', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '13px', flexShrink: 0 }}>
              {c.author?.username?.[0]?.toUpperCase()}
            </div>
            <div style={{ background: '#f7f7f7', padding: '10px 14px', borderRadius: '16px', flex: 1 }}>
              <span style={{ fontWeight: '600', fontSize: '13px', color: '#333' }}>@{c.author?.username} </span>
              <span style={{ fontSize: '14px', color: '#444' }}>{c.text}</span>
              <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#aaa' }}>{new Date(c.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
