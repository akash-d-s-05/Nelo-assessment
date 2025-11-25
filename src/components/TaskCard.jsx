import React, { useState } from 'react'

function PriorityBadge({p}){
  const map = { low: 'text-green-300 bg-green-900/10', medium: 'text-yellow-300 bg-yellow-900/10', high: 'text-red-300 bg-red-900/10' }
  return <span className={`px-2 py-1 rounded text-xs ${map[p] || map.medium}`}>{p}</span>
}

export default function TaskCard({task, onUpdate, onDelete}){
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)
  const [priority, setPriority] = useState(task.priority)
  const [dueDate, setDueDate] = useState(task.dueDate || '')

  function save(){
    onUpdate(task.id, {title, description, priority, dueDate});
    setEditing(false)
  }

  function toggle(){ onUpdate(task.id, {completed: !task.completed}) }

  function confirmDelete(){ if(window.confirm('Delete this task?')) onDelete(task.id) }

  return (
    <div className="card p-4 rounded-2xl flex justify-between items-start">
      <div className="flex-1">
        {editing ? (
          <div className="space-y-2">
            <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full p-2 rounded bg-transparent border border-gray-700" />
            <textarea value={description} onChange={e=>setDescription(e.target.value)} className="w-full p-2 rounded bg-transparent border border-gray-700" rows={3} />
            <div className="flex gap-2 items-center">
              <select value={priority} onChange={e=>setPriority(e.target.value)} className="p-2 rounded bg-transparent border border-gray-700">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} className="p-2 rounded bg-transparent border border-gray-700" />
            </div>
            <div className="flex gap-2 mt-2">
              <button onClick={save} className="px-3 py-1 rounded bg-gradient-to-r from-purple-600 to-pink-500">Save</button>
              <button onClick={()=> setEditing(false)} className="px-3 py-1 rounded border">Cancel</button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <h4 className={`text-lg font-semibold ${task.completed? 'line-through text-gray-400':'text-white'}`}>{task.title}</h4>
              <PriorityBadge p={task.priority} />
            </div>
            <p className="text-sm text-gray-300 mt-2">{task.description}</p>
            <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
              <div>Due: {task.dueDate || '—'}</div>
              <div>Status: {task.completed? 'Completed' : 'Pending'}</div>
            </div>
          </>
        )}
      </div>

      <div className="ml-4 flex flex-col items-end gap-2">
        <button onClick={toggle} className="px-2 py-1 rounded border">{task.completed? 'Undo' : 'Done'}</button>
        <button onClick={()=> setEditing(v=>!v)} className="px-2 py-1 rounded border">{editing? 'Editing':'Edit'}</button>
        <button onClick={confirmDelete} className="px-2 py-1 rounded border text-red-400">Delete</button>
      </div>
    </div>
  )
}
