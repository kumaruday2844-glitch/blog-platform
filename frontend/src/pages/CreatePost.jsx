import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function CreatePost() {
  const [form, setForm] = useState({ title: '', content: '' })
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const submit = async (e) => {
    e.preventDefault()
    if (!token) return toast.error('Please login first')
    try {
      await axios.post('/api/posts', form, { headers: { Authorization: `Bearer ${token}` } })
      toast.success('Post created! 🎉')
      navigate('/')
    } catch (err) {
      toast.error('Error creating post')
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '32px auto', padding: '0 16px' }}>
      <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: '16px', padding: '32px' }}>
        <h2 style={{ marginBottom: '24px', color: '#333' }}>Create New Post</h2>
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <input placeholder="Post title..." value={form.title} onChange={e => setForm({...form, title: e.target.value})} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '16px' }} />
          <textarea placeholder="Write your post here..." value={form.content} onChange={e => setForm({...form, content: e.target.value})} rows={8} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px', resize: 'vertical' }} />
          <button type="submit" style={{ background: '#E1306C', color: '#fff', padding: '12px', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', fontWeight: '600' }}>Publish Post 🚀</button>
        </form>
      </div>
    </div>
  )
}
