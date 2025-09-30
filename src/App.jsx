import React, { useEffect, useState } from "react";
import Add from "./components/add.jsx";
import counterContext from '../context/context.js'
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin5Line } from "react-icons/ri";


function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showFinished, setshowFinished] = useState(false)

  useEffect(() => {
    let todostring = localStorage.getItem("todos")
    if (todostring) {
      // console.log(todostring)
      let todos = JSON.parse(todostring)
      // console.log(todos)
      settodos(todos)
    }
  }, [])

  const savetoLocalStorage = () => {
    // console.log(JSON.stringify(todos))
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  const getid = () => {
  return (Math.floor(Math.random() * 200)).toString();
  }


  function handleChange(e) {
    try {
      if(e.target.value !== "") {
        settodo(e.target.value)
      }
    } catch (error) {
      console.log(`Got the error: ${error}`)
    }
  }
  function handleAdd() {
    const newTodo = { id: getid(), todo, isCompleted: false };
    const value = [...todos,newTodo];
    settodos(value);
    settodo("");
    // savetoLocalStorage();
    localStorage.setItem("todos", JSON.stringify(value));
  }
  function handleCheckbox(e) {
    const id = e.target.id;
    let newtodos = [...todos];
    let idx = todos.findIndex(ele => {
      return ele.id === id;
    })
    // console.log(`Id : ${id} Index : ${idx}`)
    newtodos[idx].isCompleted = !newtodos[idx].isCompleted
    settodos(newtodos)
    savetoLocalStorage()
  }


  function handleEdit(e, id) {
    // console.log(e)
    let t = todos.filter(ele => ele.id === id)
    // console.log(t , `Id : ${id} , todo id : ${t[0].id}  Todo length : ${t.length}`)
    if (t) {
      console.log(t)
      settodo(t[0].todo);
    }
    else {
      console.error("Todo item not found");
      return;
    }
    let newtodos = todos.filter((item) => {
      return item.id !== id
    })
    settodos(newtodos)
    savetoLocalStorage()
  }

  function toggleFinished() {
    setshowFinished(!showFinished);
  }


  function handleDelete(e, id) {
    let isdelete = confirm("Do you want to delete your todo");
    if (isdelete) {
      console.log("Before deletion", todos);
      const newtodos = todos.filter((item) => {
        return item.id !== id;
      })
      console.log("After Deletion", newtodos);
      settodos(newtodos);
      localStorage.setItem("todos", JSON.stringify(newtodos))
    }
    //   savetoLocalStorage(); // adds deleted todo when reloaded
    //   as states update a bit lately and hence the render causes
    //   to add even the recent deleted ones
  }
  return (
    <div className="App ">
      <nav className="nav  sticky z-10 top-0 w-full  h-12 pt-3  bg-gray-600 flex ">
        <ul className="flex flex-row  w-full  justify-between text-cyan-300">
          <span className="n1 w-1/3 pl-10 font-semibold" >
            <li className="item1 hover:font-bold">iTask</li>
          </span>
          <span className="n2 flex flex-row gap-16 w-60 font-semibold pr-3">
            <li className="item2  cursor-pointer hover:font-bold">Home</li>
            <li className="item3 cursor-pointer hover:font-bold">Mytasks</li>
          </span>
        </ul>
      </nav>
      <div className="body  bg-black text-white  overflow-auto h-screen flex justify-center ">
        <div className="parent flex md:w-1/2 w-full flex-col overflow-auto  space-y-4 p-7   mx-auto border-2 border-t-0 border-rose-200 ">
          <h1 className="text-3xl font-bold text-center"> My To Do Manager</h1>
          <div className="ip flex flex-row gap-5 bg-slate-900 space-x-2   p-5 h-20 w-full  border-spacing-3 border-b-2 border-white  ">
            {/* <button className="add h-7 rounded-full w-7 border-2 border-blue-500 bg-white"></button> */}
            {/* <Add /> */}
            <input type="text" name="todo" value={todo} onChange={handleChange} placeholder={"Add a new todo"}
              className="bg-slate-800 text-white focus:bg-slate-700 h-9 w-4/5 rounded-md pl-2  "></input>
            <button disabled={todo.length <= 3} className="b bg-slate-800 h-9 w-20 rounded-md disabled:bg-slate-800" onClick={handleAdd}>Add</button>
          </div>
          <div className="container ">
            <div className="toggleshow flex gap-4">
              <input type="checkbox" onChange={toggleFinished} checked={showFinished}  ></input>
              <div className="showcomp">Show Completed</div></div>
            <div className="your font-bold">Your Todos</div>
            {todos.length === 0 && <div className="text-white">No todos to display</div>
            }
            {todos.map((item) => {
              // console.log(`Displaying id of element ${index + 1}`)
              // console.log(item.id)
              if (item.todo !== "") {
                return (showFinished || !item.isCompleted) && (
                  // <div className="todocontainer flex w-full flex-col overflow-auto border-2 border-zinc-200">
                  <div key={item.id} className=" h-auto my-1 w-full bg-sky-950 rounded-lg flex py-2.5 justify-between items-center  container">
                    <div className="to h-full w-2/3 md:w-[75%] flex relative justify-around   items-center ">
                      <input type="checkbox" id={item.id} value={item.isCompleted} className="cbox absolute left-3 mr-2" checked={item.isCompleted} onChange={handleCheckbox} ></input>
                      <div className={item.isCompleted ? "line-through w-2/3 md:w-[75%] h-full pb-1 ml-6 " : " w-2/3 md:w-[75%] h-full pb-1 ml-6"}>{item.todo}</div>
                    </div>
                    <div className="btns h-full md:w-1/5 w-1/2 flex gap-x-6 ">
                      <button className="edit hover:bg-purple-950 flex justify-center  h-8 md:w-1/3 w-8 bg-cyan-700 m-0 p-2 rounded-md" onClick={(e) => { handleEdit(e, item.id) }}><FiEdit /></button>
                      <button className="delete h-8 md:w-1/3 w-8 hover:bg-purple-950 bg-cyan-700  m-0 flex justify-center p-2 rounded-md" onClick={(e) => { handleDelete(e, item.id) }}><RiDeleteBin5Line /></button>
                    </div>
                  </div>
                  // </div>
                )
              }
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;




