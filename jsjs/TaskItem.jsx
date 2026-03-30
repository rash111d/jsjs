import { Link } from "react-router-dom";

export default function TaskItem({ task, dispatch }) {
  return (
    <div>
      <h4
        style={{ textDecoration: task.completed ? "line-through" : "none" }}
      >
        {task.title}
      </h4>

      <Link to={`/tasks/${task.id}`}>Details</Link>

      <button onClick={() => dispatch({ type: "TOGGLE_TASK", payload: task.id })}>
        Toggle
      </button>

      <button onClick={() => dispatch({ type: "DELETE_TASK", payload: task.id })}>
        Delete
      </button>
    </div>
  );
}