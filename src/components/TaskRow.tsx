import type { Task } from "../types"

//so props are the one parameter components can take. Wrapped as an object
export function TaskRow(props: { task: Task; onDelete: (id: string) => void; onToggle: (id: string) => void }) {
  return (
    <li
      className="flex items-center gap-3 py-3 border-b"
      style={{ borderColor: 'var(--line)' }}
    >
      <input
        type="checkbox"
        checked={props.task.completed}
        onChange={() => props.onToggle(props.task.id)}
        className="w-5 h-5 accent-current"
        style={{ color: 'var(--accent)' }}
      />
      <span
        className={props.task.completed ? 'line-through decoration-1 flex-1 opacity-40' : 'flex-1'}
        style={{ color: props.task.completed ? 'var(--text-muted)' : 'var(--text)' }}
      >
        {props.task.name}
      </span>
      <button
        onClick={() => props.onDelete(props.task.id)}
        className="text-lg px-2"
        style={{ color: 'var(--text-muted)' }}
      >
        ×
      </button>
    </li>
  )
}