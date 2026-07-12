import { useState, useEffect, useCallback, useMemo } from "react";
import TodoItem from "./components/ToDoItem";
import useTodos from "./hooks/useTodos";

function App() {

    const [text, setText] = useState("");

    const { todos, dispatch } = useTodos();

    // Load data
    useEffect(() => {

        const savedTodos = JSON.parse(localStorage.getItem("todos"));

        if (savedTodos) {

            savedTodos.forEach(todo => {

                dispatch({

                    type: "ADD_TODO",

                    payload: todo.text

                });

            });

        }

    }, []);

    // Save data
    useEffect(() => {

        localStorage.setItem("todos", JSON.stringify(todos));

        console.log("[Effect Ran] Todos saved to localStorage");

    }, [todos]);

    // useCallback
    const handleAddTodo = useCallback(() => {

        if (text.trim() === "") return;

        dispatch({

            type: "ADD_TODO",

            payload: text

        });

        console.log("[Reducer Action]", {

            type: "ADD_TODO",

            payload: text

        });

        console.log("[State Updated] New todo added:", text);

        setText("");

    }, [text, dispatch]);

    // useMemo
    const activeTodos = useMemo(() => {

        const result = todos.filter(todo => !todo.completed);

        console.log("[Memo] Filtered", result.length, "active todos");

        return result;

    }, [todos]);

    return (

        <div className="container">

            <h1>React Hooks Todo App</h1>

            <input
                type="text"
                placeholder="Enter Todo"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button onClick={handleAddTodo}>

                Add

            </button>

            {

                todos.map(todo => (

                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        dispatch={dispatch}
                    />

                ))

            }

            <h3>

                Active Todos : {activeTodos.length}

            </h3>

        </div>

    );

}

export default App;