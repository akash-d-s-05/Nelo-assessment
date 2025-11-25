import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    setErr('')
    if(!email || !password){ setErr('Please enter email and password'); return }
    // Simple validation — accept any email/password for demo
    sessionStorage.setItem('loggedIn', 'true')
    sessionStorage.setItem('userEmail', email)
    nav('/dashboard')
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md p-6 card rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-2 glow">Welcome back</h2>
        <p className="mb-4 text-sm text-gray-400">Sign in to access your tasks</p>
        {err && <div className="text-red-400 mb-2">{err}</div>}
        <label className="block mb-2 text-sm">Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full mb-4 p-2 rounded bg-transparent border border-gray-700" placeholder="you@example.com" />
        <label className="block mb-2 text-sm">Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full mb-4 p-2 rounded bg-transparent border border-gray-700" placeholder="password" />
        <button className="w-full py-2 rounded bg-gradient-to-r from-purple-600 to-pink-500 font-semibold">Sign in</button>
      </form>
    </div>
  )
}
