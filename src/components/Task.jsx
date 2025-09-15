import { useState } from "react";
import { useDispatch } from "react-redux";
import { editTask } from "../reducers";


export default function Task({ task }) {
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(task.description);
    const dispatch = useDispatch();

    const handleChange = (e) => {
        setValue(e.target.value);
    };

    const handleSave = () => {
        dispatch(editTask({ ...task, description: value }));
        setIsEditing(false);
    };

    const handleDone = () => {
        dispatch(editTask({ ...task, isDone: !task.isDone }));
    };

    return (
        <div>
            <h2>{task.id}</h2>
            {isEditing ? (
                <>
                    <input type="text" value={value} onChange={handleChange} />
                    <button className="editsave" onClick={handleSave}>Save</button>
                </>
            ) : (
                <>
                    <span
                        style={{
                            textDecoration: task.isDone ? "underline" : "none",
                            cursor: "pointer"
                        }}
                    >
                        {task.description}
                    </span>
                    <button className="editdone" onClick={() => setIsEditing(true)}>Edit</button>
                    <button id="done" className="editdone" onClick={handleDone}>
                        {task.isDone ? "Undone" : "Done"}
                    </button>
                   
                </>
            )}

        </div>
    );
}
