import { useSelector } from "react-redux";
import MovieCard from "./Task";
import { createSelector } from "@reduxjs/toolkit";
import Task from "./Task";


function ListTask({tasks}) {
    const gettingTasks =useSelector((state) => state.user.tasks);
      const filterstatus =useSelector((state) => state.user.filter);
    const  filtertask=useSelector((state) => state.user.filteredTasks);
    return (
        <div className="todo" id="tasks">

            {filterstatus ?  filtertask.map((task) => (
                <Task  task={task} />
            )):
            gettingTasks.map((task) => (
                <Task  task={task} />
            ))}
            
        </div>
    )
}
export default ListTask