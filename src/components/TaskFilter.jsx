import React from 'react'
export default function TaskFilter({filter, setFilter, priorityFilter, setPriorityFilter}){
  return (
    <div>
      <div className="flex gap-2 mb-2">
        <button onClick={()=>setFilter('all')} className={`px-3 py-1 rounded ${filter==='all'?'bg-purple-700':'border'}`}>All</button>
        <button onClick={()=>setFilter('completed')} className={`px-3 py-1 rounded ${filter==='completed'?'bg-purple-700':'border'}`}>Completed</button>
        <button onClick={()=>setFilter('pending')} className={`px-3 py-1 rounded ${filter==='pending'?'bg-purple-700':'border'}`}>Pending</button>
      </div>
      <div className="flex gap-2 items-center">
        <label className="text-sm text-gray-400">Priority:</label>
        <select value={priorityFilter} onChange={e=>setPriorityFilter(e.target.value)} className="p-2 rounded bg-transparent border border-gray-700">
          <option value="all">All</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
    </div>
  )
}
