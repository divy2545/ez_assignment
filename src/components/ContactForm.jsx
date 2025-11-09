import React, { useState } from "react";


const ENDPOINT = 'https://vernanbackend.ezlab.in/api/contact-us/'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const validate = () => {
    if (!form.name || !form.email || !form.phone || !form.message) {
      return 'All fields are required.'
    }
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRx.test(form.email)) {
      return 'Please enter a valid email address.'
    }
    if (form.phone.length < 7) {
      return 'Please enter a valid phone number.'
    }
    return null
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const error = validate()
    if (error) {
      setStatus({ type: 'error', message: error })
      return
    }
    try {
      setStatus({ type: 'loading', message: 'Submitting…' })
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || 'Submission failed')
      }
      setStatus({ type: 'success', message: 'Form Submitted' })
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch (err) {
      setStatus({ type: 'error', message: 'Error submitting form. Please try again.' })
    }
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 space-y-4" noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-medium">Name</label>
          <input
            type="text" name="name" value={form.name} onChange={onChange}
            placeholder="Jane Doe"
            className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Email</label>
          <input
            type="email" name="email" value={form.email} onChange={onChange}
            placeholder="jane@example.com"
            className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Phone</label>
          <input
            type="tel" name="phone" value={form.phone} onChange={onChange}
            placeholder="9876543210"
            className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="space-y-1 sm:col-span-2">
          <label className="text-sm font-medium">Message</label>
          <textarea
            name="message" value={form.message} onChange={onChange}
            placeholder="Tell us about your inquiry…"
            rows={4}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button type="submit" className="btn-primary">Submit</button>
        <button
          type="button"
          onClick={() => { setForm({ name: '', email: '', phone: '', message: '' }); setStatus({ type: 'idle', message: '' }) }}
          className="btn-ghost"
        >
          Reset
        </button>
        {status.type === 'loading' && <span className="text-sm">Submitting…</span>}
        {status.type === 'success' && <span className="text-sm text-green-600 font-medium">Form Submitted</span>}
        {status.type === 'error' && <span className="text-sm text-red-600">{status.message}</span>}
      </div>
    </form>
  )
}