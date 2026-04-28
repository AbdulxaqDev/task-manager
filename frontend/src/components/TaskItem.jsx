export default function TaskItem({ task, onUpdate, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''} priority-${task.priority}`}>
      <input
        type="checkbox"
        checked={!!task.completed}
        onChange={e => onUpdate(task.id, { completed: e.target.checked })}
      />
      <span className="task-title">{task.title}</span>
      <span className={`badge ${task.priority}`}>{task.priority}</span>
      {task.due_date && (
        <span className="due-date">{task.due_date}</span>
      )}
      <button className="delete-btn" onClick={() => onDelete(task.id)}>x</button>
    </li>
  );
}
