import './TodoItem.css'

export default function TodoItem({ todo, onRemove }) {
    return (
        <div key={todo.id} className='todo-item' style={{ border: `4px solid ${todo.completed ? 'green' : 'red'}` }}>
            <h2>{todo.title}</h2>
            <p>זמן: {todo.time.toLocaleTimeString()}</p>
            <button onClick={() => onRemove(todo.id)}>🗑️</button>
        </div>
    )
}