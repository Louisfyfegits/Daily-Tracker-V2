import { useState, useEffect } from "react"
import type { Task } from "./types"
import { createTask } from "./types"
import { TaskRow } from "./components/TaskRow"

function App() {
  // tasks is an array of tasks declared in useState syntax, setTasks is a function created by useState
  const [tasks, setTasks] = useState<Task[]>(loadSavedTasks) // loaded inital tasks from local storage cache
  const [input, setInput] = useState('')
  //hook functions
    useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks]) //each time tasks changes local storage is updated


  return (
  <div className="max-w-md mx-auto min-h-screen px-6 py-8">
    <h1 className="text-3xl mb-6" style={{ color: 'var(--text)' }}>
      Daily Tasks
    </h1>

    <ul>
      {tasks.map((task) => (
        <TaskRow key={task.id} task={task} onDelete={removeTask} onToggle={toggleTask} />
      ))}
    </ul>

    <div className="flex gap-2 mt-6">
      <input
        type="text"
        placeholder="Enter your task here"
        className="flex-1 border-b-2 bg-transparent px-1 py-2 text-lg outline-none"
        style={{ borderColor: 'var(--line)' }}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="button"
        onClick={() => addTask(input)}
        className="px-4 py-2 rounded-md text-white text-lg"
        style={{ backgroundColor: 'var(--accent)' }}
      >
        Add Task
      </button>
    </div>
  </div>
)
  // Helper functions  
  function addTask(taskName: string): void {
    setTasks([...tasks, createTask(taskName)]) // current tasks + new task - submitting old list is same reference object (re-render)
    setInput('')
    
  }

  function removeTask(id: string): void {
  setTasks(tasks.filter((task) => task.id !== id)) //stream creates a new array reference
}

 function toggleTask(id: string): void {
  setTasks(
    tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }  // flip on match, and return new tasks.
        : task    //do nothing                                 
    )
  )
}

function loadSavedTasks(): Task[] {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  }

}

export default App