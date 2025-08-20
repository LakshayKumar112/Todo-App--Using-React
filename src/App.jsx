import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(true);

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      let todos = JSON.parse(todoString);
      setTodos(todos);
    }
  }, []);

  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const toggleFinished = () => {
    setshowFinished(!showFinished);
  };

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id);
    setTodo(t[0].todo);

    let newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
    saveToLS();
  };

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
    saveToLS();
  };

  const handleAdd = () => {
    if (todo.trim().length > 3) {
      setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
      setTodo("");
      saveToLS();
    }
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => item.id === id);
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToLS();
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 p-5 bg-violet-100 rounded-xl shadow-lg min-h-[80vh]">
        
        {/* Add Todo Section */}
        <div className="addTodo my-5">
          <h2 className="text-xl font-bold text-violet-900 mb-3">Add a Todo</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              onChange={handleChange}
              value={todo}
              type="text"
              placeholder="Enter your task..."
              className="flex-1 px-3 py-2 border border-violet-300 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <button
              onClick={handleAdd}
              disabled={todo.length <= 3}
              className="bg-violet-800 hover:bg-violet-900 disabled:bg-violet-500 px-4 py-2 text-sm font-bold text-white rounded-md transition-all"
            >
              Save
            </button>
          </div>
        </div>

        {/* Show Finished Toggle */}
        <div className="flex items-center gap-2 my-4">
          <input
            onChange={toggleFinished}
            type="checkbox"
            checked={showFinished}
            className="h-4 w-4 accent-violet-700"
          />
          <label className="text-violet-900 font-medium">Show Finished</label>
        </div>

        {/* Todos List */}
        <h2 className="text-xl font-bold text-violet-900 mb-3">Your Todos</h2>
        <div className="todos space-y-3">
          {todos.length === 0 && (
            <div className="m-5 text-gray-600 italic">No Todos to display</div>
          )}
          
          {todos.map(item => {
            return (
              (showFinished || !item.isCompleted) && (
                <div
                  key={item.id}
                  className="todo flex flex-col sm:flex-row sm:items-center justify-between bg-white p-3 rounded-md shadow-md hover:shadow-lg transition-all"
                >
                  <div className="flex items-center gap-3">
                    <input
                      name={item.id}
                      onChange={handleCheckbox}
                      type="checkbox"
                      checked={item.isCompleted}
                      className="h-4 w-4 accent-violet-700"
                    />
                    <div
                      className={`break-words max-w-[200px] sm:max-w-xs ${
                        item.isCompleted ? "line-through text-gray-500" : ""
                      }`}
                    >
                      {item.todo}
                    </div>
                  </div>
                  
                  {/* Buttons */}
                  <div className="flex gap-2 mt-3 sm:mt-0">
                    <button
                      onClick={(e) => handleEdit(e, item.id)}
                      className="bg-violet-800 hover:bg-violet-900 px-3 py-1 text-xs font-bold text-white rounded-md transition-all"
                    >
                      Edit
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, item.id)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 text-xs font-bold text-white rounded-md transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
