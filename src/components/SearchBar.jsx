import React from 'react'
export default function SearchBar({value, onChange}){
  return (
    <input value={value} onChange={e=>onChange(e.target.value)} placeholder="Search tasks..." className="p-2 rounded bg-transparent border border-gray-700" />
  )
}
