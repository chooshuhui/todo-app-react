import type { Todo } from "../App";
import { TodoItem } from "./TodoItem";

export function TodoList({todos, toggleTodo, deleteTodo}: {todos: Todo[], toggleTodo: (id: string, completed: boolean) => void, deleteTodo: (id: string) => void}) {
    return (
        <ul className='list'>
          { todos.map(todo =>
            <TodoItem {...todo} key={todo.id} toggleTodo={toggleTodo} deleteTodo={deleteTodo}/>
          )}
        </ul>
    )
}