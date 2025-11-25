import React, { useState } from 'react'

export default function TaskForm({onAdd}){
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')
  const [err, setErr] = useState('')

  function clear(){ setTitle(''); setDescription(''); setPriority('medium'); setDueDate(''); setErr('') }

  function handleSubmit(e){
    e.preventDefault(); setErr('')
    if(!title.trim()){ setErr('Title is required'); return }
    if(dueDate && new Date(dueDate) < new Date().setHours(0,0,0,0)){ setErr('Due date cannot be in the past'); return }
    onAdd({title: title.trim(), description: description.trim(), priority, dueDate})
    clear()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h3 className="font-semibold">Add Task</h3>
      {err && <div className="text-red-400">{err}</div>}
      <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full p-2 rounded bg-transparent border border-gray-700" placeholder="Title*" />
      <textarea value={description} onChange={e=>setDescription(e.target.value)} className="w-full p-2 rounded bg-transparent border border-gray-700" placeholder="Description" rows={3} />
      <div className="flex gap-2">
        <select value={priority} onChange={e=>setPriority(e.target.value)} className="p-2 rounded bg-transparent border border-gray-700">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} className="p-2 rounded bg-transparent border border-gray-700" />
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-1 rounded bg-gradient-to-r from-purple-600 to-pink-500">Add</button>
        <button type="button" onClick={clear} className="px-3 py-1 rounded border">Clear</button>
      </div>
    </form>
  )
}
