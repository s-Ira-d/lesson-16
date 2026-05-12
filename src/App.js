import "./App.css";
import { useEffect, useState } from "react";

// function App() {
//   const [value, setValue] = useState("");
//   const [task, setTasks] = useState([]);

//   const handleChange = (e) => {
//     setValue(e.target.value);
//   };

//   const clearInput = () => {
//     setValue("");
//   };

//   const addTask = () => {
//     if (value.trim() === "") return;

//     const task = {
//       id: Date.now(),
//       task: value,
//     };
//     setTasks([...setTasks, task]);
//   };

//   return (
//     <div>
//       <div className="ToDo">
//         <input onChange={handleChange} value={value} type="text" />
//         <button onClick={clearInput}>Clear input</button>
//         <button onClick={addTask}>Add task</button>
//       </div>
//       <div className="taskList">
//       </div>
//     </div>
//   );
// }

function App() {
  const [count, setCount] = useState(0);
  const [value, setValue] = useState("");

  const handlePlus = () => {
    setCount(count + 1);
  };

  const handleMinus = () => {
    setCount(count - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  useEffect(() => {
    document.title = count;
  }, [count]);

  return (
    <div>
      <ul style={{ ListStyle: "none" }}>
        <li>
          <button onClick={handlePlus}>+</button>
        </li>
        <li>
          <button onClick={handleMinus}>-</button>
        </li>
        <li>
          <button onClick={handleReset}>r</button>
        </li>
        <li>
          <p>{count}</p>
        </li>
      </ul>

      <input type="text" onChange={handleChange} />
      <p>Value: {value}</p>
    </div>
  );
}

export default App;
