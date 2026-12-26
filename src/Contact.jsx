import { useState } from 'react'
import { Section } from './ui'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const field = 'mt-1 w-full rounded-md border border-gray-300 p-2.5'

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    e.target.reset()
  }

  return (
    <Section id="contact" title="Connect with Our Digital Marketing Experts" subtitle="Reach Out for Tailored Strategies and Results-Driven Solutions. Let's Elevate Your Online Presence Together">
      <form onSubmit={handleSubmit} className="mx-auto grid max-w-3xl gap-4 rounded-xl p-6 shadow-lg md:grid-cols-2">
        <label>Name<input required autoComplete="name" placeholder="Enter your name" className={field} /></label>
<label>Phone<input type="tel" autoComplete="tel" placeholder="Enter your number" className={field} /></label>
<label>Email<input required type="email" autoComplete="email" placeholder="Enter your email" className={field} /></label>
<label className="flex flex-col md:col-start-2 md:row-start-1 md:row-span-3">Message<textarea required placeholder="Enter your Message" className={`${field} min-h-32 flex-1`} /></label>
        <div className="text-center md:col-span-2">
          <button type="submit" className="rounded-full bg-brand px-10 py-2.5 font-medium text-white">Get started</button>
          <p role="status" className="mt-2 text-sm">{sent && 'Thank you. This is a demo form, so nothing was sent.'}</p>
        </div>
      </form>
    </Section>
  )
}