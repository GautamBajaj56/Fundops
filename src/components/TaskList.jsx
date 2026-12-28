export default function TaskList({tasks}){
    return <>
    <ol>{tasks.map((task)=>(<li key = {task.id}>Title: {task.title} Status: {task.status} </li>))}</ol>
    
    
    </>
}