import { useState } from 'react';
import './App.css';

function App() {
  let [todolist, setTodolist] = useState([]);

  let saveToDoList = (event) => {
    event.preventDefault();

    let toname=event.target.toname.value.trim();
    if(!todolist.includes(toname)){
      let finalToDoList=[...todolist,toname];
      setTodolist(finalToDoList);

    }
    else{
      alert("Task already exists!");
    }
  }  

  let list=todolist.map((value,index)=>{
    return (
      <ToDoListItem value={value} key={index} indexNumber={index} 
      todolist={todolist}
      setTodolist={setTodolist}
      
      />
    )
  });
  return (
    <div className="App">
      <h1>To-Do List</h1>
      <form onSubmit={saveToDoList}>
        <input type="text" placeholder="Add a new task" name="toname" />
        <button type="submit">Add Task</button>
      </form>

      <div className="outerDiv">
        <ul>
          {list}
        </ul>
      </div>

     
    </div>
    );
  }

export default App;

function ToDoListItem({value, indexNumber, todolist, setTodolist}){

  let [status,setStatus]=useState(false);
  let deleteRow=()=>{
    let finalData=todolist.filter((v,i)=> i!==indexNumber)
    setTodolist(finalData);

  };

  let checkStatus=()=>{
    setStatus(!status);
  };

  return(
    <li className={status ? "completetodo" : ""} onClick={checkStatus}>{indexNumber+1}. {value}  <span onClick={deleteRow}>&times;</span> </li>
  );
}