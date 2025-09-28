interface TodoItemProps {
    id: any,
    title: string,
    completed: boolean,
    toggleTodo: (id: string, completed: boolean) => void,
    deleteTodo: (id: string) => void
}
export function TodoItem({id, title, completed, toggleTodo, deleteTodo}: TodoItemProps) {
    return (
        <li>
                <label className='todo-item'>
                  <input 
                    type='checkbox' 
                    checked={completed} 
                    onChange={e => toggleTodo(id, e.target.checked)}
                  />
                  {title}
                </label>
                <button 
                  onClick={() => deleteTodo(id)} 
                  className='btn btn-danger' 
                  id={id}
                >
                  Delete
                </button>
              </li>
    )
}