export function startCron(getTasks){
  // getTasks is a function that returns current tasks array
  // we'll keep interval id to allow clearing if needed
  const id = setInterval(()=>{
    const tasks = getTasks()
    const pending = tasks.filter(t => !t.completed)
    if(pending.length){
      // Simulate sending email — here we just log
      console.log('[MAIL BOT] Pending tasks reminder:', pending.map(p=>({id:p.id,title:p.title,due:p.dueDate})))
    } else {
      console.log('[MAIL BOT] No pending tasks at this time.')
    }
  }, 20 * 60 * 1000) // 20 minutes
  return id
}
