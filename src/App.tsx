import { useEffect, useState } from 'react'
import './styles.css'
import AppBar from './components/AppBar'
import { Grid } from '@mui/material'
import { NewTodoForm } from './components/NewTodoForm'
import { TodoList } from './components/TodoList'

export type Todo = {
  id: any,
  title: string,
  completed: boolean
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const localValue = sessionStorage.getItem("TODOS")
    return localValue? JSON.parse(localValue) : []
  })

  // store todo list in local storage
  useEffect(() => {
    sessionStorage.setItem("TODOS", JSON.stringify(todos))
  }, [todos])

  function addTodo(title: string) {
    setTodos(currentTodos => {
      console.log("new item added") // logged twice
      return [
        ...currentTodos, 
        { id: crypto.randomUUID(), title, completed: false}
      ]
    })
  }

  function toggleTodo(id: any, completed: boolean) {
    setTodos(currentTodos => {
      return currentTodos.map(todo => {
        if (todo.id == id) {
          return {...todo, completed}
        }

        return todo
      })
    })
  }

  function deleteTodo(id: any) {
    console.log("delete clicked")
    setTodos(currentTodos => currentTodos.filter(todo => todo.id != id))
  }

  // function handleDelete(e: any) { 
  //   console.log("delete clicked", e.target) // logged once
  //   setTodos(currentTodos => {
  //     const indexToDelete = currentTodos.findIndex(item => item.id == e.target.id)
  //     currentTodos.splice(indexToDelete, 1)
  //     console.log("after deleting, the list looks like this", currentTodos) // logged twice
  //     // return currentTodos // this will not work as state is immutable
  //     return [...currentTodos] // we have to destructure array for this to work
  //   })
  // }

  return (
    <Grid container>
      <Grid size={12}>
        <AppBar></AppBar>
      </Grid> 
      <Grid>
        <NewTodoForm addTodo={addTodo}/>
        <h1 className='header'>To-Do List</h1>
        { todos.length === 0 && "Add an item to get started." }
        <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo}/>
      </Grid>
    </Grid>
  )
}