import { useState } from 'react'
import Navbar from './componets/Navbar'
import './App.css'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])

  const handleAdd = () => {
    if (todo.trim() !== "") {
      setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
      setTodo("")
      console.log(todo)

    }
  }
   //anfn this function to input value store in todos
  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleEdit = (index) => {
    const newTodo = prompt("Edit todo:", todos[index].todo)
    if (newTodo !== null && newTodo.trim() !== "") {
      const updatedTodos = [...todos]
      updatedTodos[index].todo = newTodo
      setTodos(updatedTodos)
    }
  }

  const handleDelete = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index)
    setTodos(updatedTodos)
  }

  const handleCheckbox = (e) => {
    const id = e.target.name
    const index = todos.findIndex(item => item.id === id)
    if (index !== -1) {
      const newTodos = [...todos]
      newTodos[index].isCompleted = !newTodos[index].isCompleted
      setTodos(newTodos)
    }
  }

  return (
    <>
      <Navbar className="" />

      <div className="container md:w-[800px] bg-violet-100 w-[400px] mx-auto p-6 my-10 rounded-xl min-h-[80vh]">
        
        <h1 className='font-bold text-xl mb-2'>Add a Todo</h1>
     <div className='flex justify-center'>
        <input
          onChange={handleChange}
          value={todo}
          type="text"
          placeholder='Enter task...'
          className='border border-none rounded p-2 bg-white w-[675px] items-center '
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 mx-2 px-3.5 py-2 rounded-lg text-white font-bold" >
          Add
        </button>
       </div>
      
        <h2 className='font-bold mt-4 text-lg'>Your Todos</h2>
        <div className="sapration h-[0.8px] bg-black opacity-50 w-full my-1"></div>
        <div className="todo space-y-2 mt-2">

          {todos.length ===0 && <div>No Todos to Display</div>}
         
          {todos.map((item, index) => (
            <div key={item.id} className="flex items-center justify-between bg-white p-2 rounded">
              <input                        /* this is checkbox */
                type="checkbox"
                name={item.id}
                onChange={handleCheckbox}
                checked={item.isCompleted}
              />                                            
              <div className={`flex-1 px-4 ${item.isCompleted ? "line-through text-gray-500" : ""}`}>   
                {item.todo}        
              </div>  
              
              <div className="button flex">
                <button
                  onClick={() => handleEdit(index)}
                  className='bg-blue-600 mx-2 px-2 py-1 rounded-lg text-white font-bold'
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  className="bg-red-600 px-2 py-1 rounded-lg text-white font-bold"
                >
                  Delete
                </button>
              </div>
            </div> 
          ))}
        </div>
      </div>
    </>
  )
}

export default App
