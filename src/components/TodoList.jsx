

import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { toggleTodo, removeTodo } from '../todosSlice'
import { ListGroup, Button, Form } from 'react-bootstrap'
import EditTodoModal from './EditTodoModal'

function TodoList() {
  const todos = useSelector((state) => state.todos)
  const dispatch = useDispatch()

  const [editTodo, setEditTodo] = useState(null)

  return (
    <>
      <ListGroup>
        {todos.map((todo) => (
          <ListGroup.Item
            key={todo.id}
            className="d-flex justify-content-between align-items-center"
          >
            <Form.Check
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo.id))}
              label={
                <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                  {todo.name}
                </span>
              }
            />
            <div>
              <Button
                variant="warning"
                size="sm"
                className="me-2"
                onClick={() => setEditTodo(todo)}
              >
                Edit
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => dispatch(removeTodo(todo.id))}
              >
                Remove
              </Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>

      {editTodo && (
        <EditTodoModal todo={editTodo} onHide={() => setEditTodo(null)} />
      )}
    </>
  )
}

export default TodoList
