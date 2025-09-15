import { useState } from 'react';
import './App.css';
import { useDispatch, useSelector } from "react-redux";
import { createTask, filterTask } from "./reducers";  // <-- import filterTask
import ListTask from './components/ListTask';
import Addtask from './components/Addtask';

function App() {
  const tasks = useSelector(state => state.user.filteredTasks || state.user.tasks); 
  const dispatch = useDispatch();
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim()) {
      dispatch(createTask({
        id: Date.now(),
        description: task,
        isDone: false
      }));
      setTask("");
    }
  };

  const handleFilter = (done) => {
    dispatch(filterTask(
     done 
    )); 
  };

  return (
    <div>
      <h1>To-Do List</h1>
     <Addtask />

      <div className='filter'>
        <button id="all" onClick={() => handleFilter("all")}>All</button>
        <button id="done" onClick={() => handleFilter("done")}>Done</button>
        <button id="undone" onClick={() => handleFilter("notDone")}>Undone</button>
      </div>

      <ListTask tasks={tasks} />
    </div>
  );
}

export default App;
