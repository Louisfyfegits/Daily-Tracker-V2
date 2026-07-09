import { useState } from "react"
import type { Task } from "./types"
import { createTask } from "./types"
import { TaskRow } from "./components/TaskRow"

function App() {
  // tasks is an array of tasks declared in useState syntax, setTasks is a function created by useState
  const [tasks, setTasks] = useState<Task[]>([]) // ([]) is initial value
  const [input, setInput] = useState('')

  // Helper functions
  function addTask(taskName: string) {
    setTasks([...tasks, createTask(taskName)]) // current tasks + new task - submitting old list is same reference object (re-render)
    setInput('')
  }

  return (
    <div className="App">
      <label className="dailytaskslabel">Daily Tasks</label>

      <div className="dailytasks">
        <ul>
          {tasks.map((task) => (
            <TaskRow key={task.id} task={task} /> 
          ))}
        </ul>
      </div>

      <input
        type="text"
        placeholder="Enter your task here"
        className="task-input"
        value={input} // the input hook, updated on every change below
        onChange={(e) => setInput(e.target.value)}
      />

      <button type="button" onClick={() => addTask(input)}>
        Add Task
      </button>
    </div>
  )
}

export default App