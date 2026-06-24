import { useState } from 'react'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')

  async function handleSubmit(e: any) {
    e.preventDefault()
    setMsg('')
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name, password })
    })
    const data = await res.json()
    if (res.ok) setMsg('Signup successful — check your email')
    else setMsg(data?.error || 'Signup failed')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-6 bg-white rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Sign up</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm">Full name</label>
            <input value={name} onChange={(e)=>setName(e.target.value)} className="w-full border px-2 py-1 rounded" />
          </div>
          <div>
            <label className="block text-sm">Email</label>
            <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" className="w-full border px-2 py-1 rounded" />
          </div>
          <div>
            <label className="block text-sm">Password</label>
            <input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" className="w-full border px-2 py-1 rounded" />
          </div>
          <div>
            <button className="w-full bg-blue-600 text-white py-2 rounded">Create account</button>
          </div>
        </form>
        {msg && <p className="mt-3">{msg}</p>}
      </div>
    </div>
  )
}
