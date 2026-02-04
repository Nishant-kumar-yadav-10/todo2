import { useState } from 'react'

function App() {
  const [input,setInput]=useState("")
  const [todoList,settodoList]=useState([])
  const addTodoitem=()=>{
    const item={
      id:0,
      text:input,
      completed:false,
    }
    settodoList(item)
    setInput("")

  }
  

  return (
    <>
      <input type='text' placeholder='enter todo' value={input} onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={()=>addTodoitem()}>Add</button>
      <ul>
        {
          todoList.map(t=><li>
            <input type="checkbox"/>
            <span>{t.text}</span>
            <button>Delete</button>
          </li>)
        }
      </ul>
    </>
  )
}

export default App
