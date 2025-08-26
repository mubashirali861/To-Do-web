import React from 'react'
import "./TaskCard.css"
import Tag from "./Tag"
import Deleteicon from "../assets/delete.png"

const TaskCard = ({title,tags,handleDelete,index}) => {
  return (
    <article className='task_card'>
        <p className='task_text'>{title}</p>
        <div className='task_card_bottom_line'>
            <div className="task_card_tags">
                {
                  tags.map((tag,index)=> (<Tag selected={true} key={index} tagName={tag}/>))
                }
            </div>
            <div className="task_delete" onClick={()=>handleDelete(index)}>
                <img src={Deleteicon} className='delete_icons' alt="" />
            </div>
        </div>
    </article>
  )
}

export default TaskCard
