import React, { useEffect, useState } from 'react'
import "./App.css";
import TaskForm from './component/TaskForm';
import TaskColumn from './component/TaskColumn';
import TodoIcon from "./assets/direct-hit.png"
import Doingicon from "./assets/glowing-star.png"
import Doneicon from "./assets/check-mark-button.png"

let oldTasks=localStorage.getItem("tasks");

const App = () => {
  let [tasks,setTasks]=useState(JSON.parse(oldTasks)||[]);

   useEffect(()=>{
      localStorage.setItem("tasks",JSON.stringify(tasks));
   },[tasks]);
  let handleDelete=(taskIndex)=>{
    let newTask=tasks.filter((task,index)=>index!==taskIndex)
    setTasks(newTask)
  }
  return (
    <div className='app'>
      <TaskForm setTasks={setTasks}/>
      <main className='App_Main'>
        <TaskColumn title="To do" icon={TodoIcon} tasks={tasks} status="todo" handleDelete={handleDelete} />
        <TaskColumn title="Doing" icon={Doingicon} tasks={tasks} status="doing" handleDelete={handleDelete}/>
        <TaskColumn title="Done" icon={Doneicon} tasks={tasks} status="done" handleDelete={handleDelete}/>

        
      </main>
    </div>
  )
}

export default App
