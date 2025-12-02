import React, { useState } from 'react'
import { motion } from 'framer-motion'
// If you use EmailJS, you'll add the config in environment variables


export default function Contact() {
const [form, setForm] = useState({ name: '', email: '', message: '' })
const [loading, setLoading] = useState(false)
const [sent, setSent] = useState(false)


const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })


const onSubmit = async (e) => {
e.preventDefault()
setLoading(true)


try {
// Placeholder: integrate EmailJS or your API here.
// Example with fetch:
// await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })


await new Promise((r) => setTimeout(r, 700))
setSent(true)
setForm({ name: '', email: '', message: '' })
} catch (err) {
console.error(err)
alert('There was an error sending the message.')
} finally {
setLoading(false)
}
}


return (
<div className="max-w-2xl">
<header className="mb-6">
<h1 className="text-3xl font-bold">Get in touch</h1>
<p className="text-gray-600 dark:text-gray-300">Tell us about your project — we’ll respond within 48 hours.</p>
</header>


{sent && (
<div className="p-4 mb-6 rounded-lg bg-emerald-50 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-200">
Thanks — your message was sent.
</div>
)}


<motion.form onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
<div>
<label className="block text-sm">Name</label>
<input name="name" value={form.name} onChange={onChange} required className="input" />
</div>


<div>
<label className="block text-sm">Email</label>
<input name="email" type="email" value={form.email} onChange={onChange} required className="input" />
</div>


<div>
<label className="block text-sm">Message</label>
<textarea name="message" value={form.message} onChange={onChange} required className="input h-32" />
</div>


<button type="submit" className="btn-primary" disabled={loading}>
{loading ? 'Sending...' : 'Send message'}
</button>
</motion.form>
</div>
)
}