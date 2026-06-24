import { useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [category, setCategory] = useState('work')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = task.trim()
    if (!trimmed) return

    setTodos((current) => [
      ...current,
      {
        id: Date.now(),
        text: trimmed,
        done: false,
        category,
        priority,
        dueDate,
        createdAt: new Date(),
      },
    ])
    setTask('')
    setCategory('work')
    setPriority('medium')
    setDueDate('')
  }

  const toggleTodo = (id) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }

  const deleteTodo = (id) => {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  const editTodo = (id, updates) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, ...updates } : todo,
      ),
    )
  }

  const getFilteredTodos = () => {
    let filtered = todos

    // Filter by status
    if (filter === 'active') {
      filtered = filtered.filter((todo) => !todo.done)
    } else if (filter === 'completed') {
      filtered = filtered.filter((todo) => todo.done)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter((todo) =>
        todo.text.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Sort by priority and due date
    filtered.sort((a, b) => {
      const priorityOrder = { high: 1, medium: 2, low: 3 }
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
      if (a.dueDate && b.dueDate) {
        return new Date(a.dueDate) - new Date(b.dueDate)
      }
      return 0
    })

    return filtered
  }

  const getPriorityColor = (priority) => {
    const colors = {
      high: '#ef4444',
      medium: '#f59e0b',
      low: '#10b981',
    }
    return colors[priority] || '#6b7280'
  }

  const filteredTodos = getFilteredTodos()
  const completedCount = todos.filter((todo) => todo.done).length
  const activeCount = todos.filter((todo) => !todo.done).length

  return (
    <div className="todo-app">
      <header className="todo-header">
        <div>
          <p className="eyebrow">Advanced Todo Manager</p>
          <h1>Organize Your Tasks</h1>
        </div>
        <p className="summary">
          Manage tasks with priorities, categories, and due dates. Stay focused and productive.
        </p>
      </header>

      <form className="todo-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group full-width">
            <label htmlFor="task-input">📝 Task Description</label>
            <div className="input-wrapper">
              <input
                id="task-input"
                value={task}
                onChange={(event) => setTask(event.target.value)}
                placeholder="What needs to be done?"
                autoComplete="off"
              />
            </div>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">📂 Category</label>
            <div className="select-wrapper">
              <select
                id="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="work">💼 Work</option>
                <option value="personal">👤 Personal</option>
                <option value="shopping">🛒 Shopping</option>
                <option value="health">❤️ Health</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="priority">⚡ Priority</label>
            <div className="select-wrapper">
              <select
                id="priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
              >
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="due-date">📅 Due Date</label>
            <div className="input-wrapper">
              <input
                id="due-date"
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
              />
            </div>
          </div>
        </div>

        <button type="submit" className="btn-add">✨ Add Task</button>
      </form>

      <div className="controls">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            📋 All
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            ⏳ Active
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            ✅ Completed
          </button>
        </div>
      </div>

      {todos.length === 0 ? (
        <p className="empty-state">No tasks yet. Start by adding one.</p>
      ) : (
        <section className="todo-list-section">
          <div className="todo-summary">
            <span className="stat">
              <strong>{todos.length}</strong> Total
            </span>
            <span className="stat">
              <strong>{activeCount}</strong> Active
            </span>
            <span className="stat">
              <strong>{completedCount}</strong> Completed
            </span>
          </div>

          {filteredTodos.length === 0 ? (
            <p className="no-results">No tasks match your filters.</p>
          ) : (
            <ul className="todo-list">
              {filteredTodos.map((todo) => (
                <li
                  key={todo.id}
                  className={`todo-item ${todo.done ? 'done' : ''} priority-${todo.priority}`}
                >
                  <div className="todo-checkbox">
                    <input
                      type="checkbox"
                      checked={todo.done}
                      onChange={() => toggleTodo(todo.id)}
                    />
                  </div>

                  <div className="todo-content">
                    <p className="todo-text">{todo.text}</p>
                    <div className="todo-meta">
                      <span className="badge category">
                        {todo.category === 'work' && '💼'}
                        {todo.category === 'personal' && '👤'}
                        {todo.category === 'shopping' && '🛒'}
                        {todo.category === 'health' && '❤️'}
                        {' '}{todo.category}
                      </span>
                      <span
                        className="badge priority"
                        style={{ borderColor: getPriorityColor(todo.priority) }}
                      >
                        {todo.priority === 'high' && '🔴'}
                        {todo.priority === 'medium' && '🟡'}
                        {todo.priority === 'low' && '🟢'}
                        {' '}{todo.priority}
                      </span>
                      {todo.dueDate && (
                        <span className="badge due-date">📅 {todo.dueDate}</span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn-delete"
                    onClick={() => deleteTodo(todo.id)}
                    title="Delete task"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}

export default App
