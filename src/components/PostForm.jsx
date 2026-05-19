import { useState } from 'react'
import { sendDummyUser } from '../services/api'

export default function PostForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState(null)

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setMessage(null)

    try {
      await sendDummyUser(formData)
      setMessage({ type: 'success', text: 'Data berhasil dikirim dengan method POST.' })
      setFormData({ name: '', email: '', phone: '' })
    } catch (error) {
      setMessage({ type: 'error', text: 'Data gagal dikirim.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="panel" id="post-api">
      <div className="panel-header">
        <div>
          <h2>Latihan POST API</h2>
          <p>Form ini mengirim data dummy ke JSONPlaceholder menggunakan axios.post().</p>
        </div>
      </div>

      <form className="post-form" onSubmit={handleSubmit}>
        <input
          name="name"
          type="text"
          placeholder="Nama lengkap"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          type="tel"
          placeholder="Nomor telepon"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <button className="btn primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Mengirim...' : 'Simpan Data'}
        </button>
      </form>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}
    </section>
  )
}
