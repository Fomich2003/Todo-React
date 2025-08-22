import { useState } from "react"

function App() {
  const [text, setText] = useState("")
  const [favorite, setFavorite] = useState(false)
  const [todos, setTodos] = useState([])

  const addTodo = () => {

    const newTodo = {
      text,
      timestamp: Date.now(),
      favorite
    }

    setTodos(prev => [...prev, newTodo])
    setText("")
    setFavorite(false)
  }

  return (
    <main>
      <h1>Список завдань</h1>

      <input
        type="text"
        placeholder="Нове завдання"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={favorite}
          onChange={(event) => setFavorite(event.target.checked)}
        />
        Улюблене
      </label>

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index + todo.timestamp}>
            {todo.text} - {new Date(todo.timestamp).toLocaleString()}
            {todo.favorite ? " (улюблене)" : ""}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
