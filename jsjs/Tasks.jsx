import { useReducer, useRef } from "react";
import { reducer, initialState } from "../reducer/reducer";
import TaskItem from "../components/TaskItem";

export default function Tasks() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const inputRef = useRef();
  const textareaRef = useRef();

  const addTask = () => {
    const title = inputRef.current.value;
    const description = textareaRef.current.value;

    if (!title) return;

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Date.now(),
        title,
        description,
        completed: false
      }
    });

    inputRef.current.value = "";
    textareaRef.current.value = "";
    inputRef.current.focus();
  };

  const filteredTasks = state.tasks
    .filter(t => t.title.toLowerCase().includes(state.search.toLowerCase()))
    .filter(t => {
      if (state.filter === "COMPLETED") return t.completed;
      if (state.filter === "ACTIVE") return !t.completed;
      return true;
    });

  return (
    <div>
      <h2>Tasks</h2>

      <input ref={inputRef} placeholder="Title" />
      <textarea ref={textareaRef} placeholder="Description" />
      <button onClick={addTask}>Add</button>

      <br />

      <input
        placeholder="Search"
        onChange={e =>
          dispatch({ type: "SET_SEARCH", payload: e.target.value })
        }
      />

      <select
        onChange={e =>
          dispatch({ type: "SET_FILTER", payload: e.target.value })
        }
      >
        <option value="ALL">All</option>
        <option value="COMPLETED">Completed</option>
        <option value="ACTIVE">Active</option>
      </select>

      <button onClick={() => dispatch({ type: "CLEAR_COMPLETED" })}>
        Clear Completed
      </button>

      <h3>
        Total: {state.tasks.length} | Done:{" "}
        {state.tasks.filter(t => t.completed).length}
      </h3>

      {filteredTasks.length === 0 && <p>No tasks yet</p>}

      {filteredTasks.map(task => (
        <TaskItem key={task.id} task={task} dispatch={dispatch} />
      ))}
    </div>
  );
}   