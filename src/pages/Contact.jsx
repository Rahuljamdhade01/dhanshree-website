import React, {useState} from 'react'
import { motion } from 'framer-motion'

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''})
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Replace: hook to real API or email service
    console.log('send', form)
    setSent(true)
    setForm({name:'', email:'', message:''})
  }

  return (
    <motion.section className="max-w-3xl mx-auto p-8" initial={{y:10, opacity:0}} animate={{y:0, opacity:1}} exit={{opacity:0}}>
      <h2 className="text-3xl font-bold">Contact Us</h2>
      <p className="text-gray-600 mt-2">Have a project? Fill the form and we'll be in touch within 2 business days.</p>

      {sent ? (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded">Thanks — your message has been sent.</div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="mt-1 w-full border rounded-md p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input required type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="mt-1 w-full border rounded-md p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Message</label>
            <textarea required value={form.message} onChange={e=>setForm({...form, message:e.target.value})} rows={6} className="mt-1 w-full border rounded-md p-2" />
          </div>
          <div>
            <button type="submit" className="px-4 py-2 bg-accent text-white rounded-md">Send Message</button>
          </div>
        </form>
      )}
    </motion.section>
  )
}
