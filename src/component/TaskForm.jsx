import React, { useState } from 'react'
import "./TaskForm.css"
import Tag from './Tag'

const TaskForm = ({setTasks}) => {
  let [taskData,setTaskData]=useState({
    task:"",
    status:"todo",
    tags:[]
  });

  let checkTag=(tag)=>{
    return taskData.tags.some(item => item === tag)
  }
  const selectTag=(tag)=>{
     if(taskData.tags.some(item => item === tag)){
      const filterTags= taskData.tags.filter(item => item!==tag)
      setTaskData(prev => {
        return{...prev,tags:filterTags}
      })
     }else{
      setTaskData(prev =>{
         return {...prev,tags:[...prev.tags,tag]}
      })
     }
  }
  let Handlechange=(e)=>{
    
    let {name,value}=e.target

    setTaskData(prev =>{
      return {...prev,[name]:value}
    })
 
  }
    let handleSubmit=(e)=>{
      e.preventDefault();
         console.log(taskData);
         setTasks(prev =>{
          return [...prev,taskData]
         })

         setTaskData({
          task:"",
          status:"todo",
          tags:[]
        })
    } 

 return (
        <header className='App_Header'>
         <form onSubmit={handleSubmit}>
            <input className='task_input' type="text" placeholder='Enter your task' name='task' value={taskData.task} onChange={Handlechange} />

           <div className='task_form_bottom_line'>
            <div>
            <Tag tagName="Html" selectTag={selectTag} selected={checkTag("Html")} />
            <Tag tagName="Css" selectTag={selectTag} selected={checkTag("Css")}/>
            <Tag tagName="javascript"selectTag={selectTag} selected={checkTag("javascript")}/>
            <Tag tagName="React" selectTag={selectTag} selected={checkTag("React")}/>

            </div>
        
          
          <div>
           <select className='task_status'name='status' value={taskData.status} onChange={Handlechange}>
            <option value="todo">To DO</option>
            <option value="doing">Doing</option>
            <option value="done">Done</option>
           </select>
            <button className='task_submit'>+Add Task</button>
            </div>

           </div>
         </form>
        </header>
  )
}

export default TaskForm
