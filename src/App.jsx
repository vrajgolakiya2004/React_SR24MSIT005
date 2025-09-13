import React from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">My Todos</h1>
      
      {/* Todo Input */}
      <div className="todo-input-wrapper">
        <TodoInput />
      </div>

      {/* Todo List */}
      <div className="todo-list-wrapper">
        <TodoList />
      </div>

      {/* Optional Empty State */}
      <p className="empty">You have no tasks. Add something to get started!</p>
    </div>
  )
}

export default App
