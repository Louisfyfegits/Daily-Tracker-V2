import type { Task } from "../types"

//so props are the one parameter components can take. Wrapped as an object
export function TaskRow({ task }: { task: Task }) {
  return  <li>{task.name}</li>
}