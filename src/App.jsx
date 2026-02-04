import { useState } from 'react'

function App() {
  const [input,setInput]=useState("")
  const [todoList,settodoList]=useState([])
  const addTodoitem=()=>{
    const item={
      id:todoList.length+1,
      text:input,
      completed:false,
    }
    settodoList(prev=>[...prev,item])
    setInput("")

  }
   const toggleCompleted=(id)=>{ settodoList(todoList.map(t=>{
    if(t.id==id){
      return {...t,completed:!t.completed}
    }
    else{
      return t
    }
   })) } 

   const deleteTodo=(id)=>{settodoList(todoList.filter(t=>t.id!==id))}
  

  return (
    <>
      <input type='text' placeholder='enter todo' value={input} onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={()=>addTodoitem()}>Add</button>
      <ul>
        {
          todoList.map(t=><li key={t.id}>
            <input type="checkbox" checked={t.completed} onChange={()=>toggleCompleted(t.id)}/>
            <span className={t.completed?'strikethrough':""}>{t.text}</span>
            <button onClick={()=>deleteTodo(t.id)}>Delete</button>
          </li>)
        }
      </ul>
    </>
  )
}

export default App
