import React from 'react'
import AcceptTask from '../components/taskList/AcceptTask'
import CompleteTask from '../components/taskList/CompleteTask'
import NewTask from '../components/taskList/NewTask'
import FailedTask from '../components/taskList/FailedTask'

const TaskList = ({data}) => {
  return (
   <>
    <div id="tasklist" className="h-[320px] sm:h-[350px] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-5 mt-5 sm:mt-10">
      
     {data?.tasks?.map((elme, idx) => {
      if(elme.active){
        return <AcceptTask key={idx} data={elme} />
      }
      if(elme.newTask){
        return <NewTask key={idx} data={elme} />
      }
      if(elme.completed){
        return <CompleteTask key={idx} data={elme} />
      }
      if(elme.failed){
        return <FailedTask key={idx} data={elme} />
      }

     })}
     
      {/* You can add more cards here similarly to check the horizontal scroll */}
    </div>
   </>
  )
}

export default TaskList
