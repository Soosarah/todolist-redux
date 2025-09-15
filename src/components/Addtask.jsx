
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createTask } from "../reducers";

const Addtask = () => {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAddTask = () => {
    if (description.trim()) {
      const newTask = {
        id: Date.now(),
        description,
        isDone: false
      };
      dispatch(createTask(newTask));
      setDescription("");
    }
  };

  return (
    <div className="addtask">
      <input
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Add a new task"
      />
      <button id="add" onClick={handleAddTask}>Add Task</button>
      
    </div>
  );
};

export default Addtask;