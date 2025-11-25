import React, { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import TaskForm from '../components/TaskForm'
import TaskCard from '../components/TaskCard'
import TaskFilter from '../components/TaskFilter'
import SearchBar from '../components/SearchBar'
import useDebounce from '../hooks/useDebounce'
import { startCron } from '../utils/cronMail'

function uid(){ return Math.random().toString(36).slice(2,9) }

export default function Dashboard(){
  const nav = useNavigate()
  const [tasks, setTasks] = useState(()=>{ try{ return JSON.parse(localStorage.getItem('tasks')||'[]') }catch{ return [] } })
  const [filter, setFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(()=>{ if(!sessionStorage.getItem('loggedIn')) nav('/login') },[nav])

  useEffect(()=> localStorage.setItem('tasks', JSON.stringify(tasks)), [tasks])

  // Cron mail
  useEffect(()=>{
    const id = startCron(()=> tasks)
    return ()=> clearInterval(id)
  },[tasks])

  const addTask = (t)=>{
    setTasks(prev => [{...t, id: uid(), completed:false, createdAt: Date.now()}, ...prev])
  }
  const updateTask = (id, fields)=>{
    setTasks(prev => prev.map(p=> p.id===id? {...p,...fields}:p))
  }
  const deleteTask = (id)=>{
    setTasks(prev => prev.filter(p=>p.id!==id))
  }

  const debounced = useDebounce(search, 400)

  const filteredTasks = tasks.filter(t=>{
    if(filter==='completed' && !t.completed) return false
    if(filter==='pending' && t.completed) return false
    if(priorityFilter!=='all' && t.priority !== priorityFilter) return false
    if(debounced){
      const q = debounced.toLowerCase()
      const match = t.title.toLowerCase().includes(q) || (t.description||'').toLowerCase().includes(q)
      if(!match) return false
    }
    return true
  })

  const logout = ()=>{ sessionStorage.clear(); nav('/login') }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">Dashboard</h2>
          <p className="text-sm text-gray-400">Manage your tasks</p>
        </div>
        <div className="flex gap-3 items-center">
          <SearchBar value={search} onChange={setSearch} />
          <button onClick={logout} className="px-3 py-1 rounded border">Logout</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1 card p-4 rounded-2xl">
          <TaskForm onAdd={addTask} />
          <div className="mt-4">
            <TaskFilter filter={filter} setFilter={setFilter} priorityFilter={priorityFilter} setPriorityFilter={setPriorityFilter} />
          </div>
        </div>

        <div className="md:col-span-2 space-y-3">
          {filteredTasks.length===0 ? (
            <div className="p-6 card rounded-2xl">No tasks match the criteria.</div>
          ) : (
            filteredTasks.map(t=> (
              <TaskCard key={t.id} task={t} onUpdate={updateTask} onDelete={deleteTask} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
