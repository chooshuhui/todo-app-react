import { useState } from "react"

export function NewTodoForm({ addTodo }: { addTodo: (newItem: string) => void }) {
    const [newItem, setNewItem] = useState("")

    function handleSubmit(e: any) {
        e.preventDefault() // prevent the page from refreshing when submitting form
        if (newItem === "") return 

        addTodo(newItem)
        setNewItem("")
    }

    return (
        <form onSubmit={handleSubmit} className='new-item-form'>
          <div className='form-row'>
            <label htmlFor='item'>New Item</label>
            <input 
              value={newItem} 
              onChange={e => setNewItem(e.target.value)}
              type='text' 
              id='item'
            />
          </div>
          <button className='btn' onClick={e => e.currentTarget.blur()}>Add</button>
        </form>
    )
}