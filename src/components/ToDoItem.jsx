function TodoItem({ todo, dispatch }) {

    function toggleTodo() {

        dispatch({

            type: "TOGGLE_TODO",

            payload: todo.id

        });

    }

    function deleteTodo() {

        dispatch({

            type: "DELETE_TODO",

            payload: todo.id

        });

    }

    return (

        <div className="todo-item">

            <span
                style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    color: todo.completed ? "green" : "black"
                }}
            >
                {todo.text}
            </span>

            <div>

                <button onClick={toggleTodo}>

                    {todo.completed ? "Undo" : "Done"}

                </button>

                <button onClick={deleteTodo}>

                    Delete

                </button>

            </div>

        </div>

    );

}

export default TodoItem;