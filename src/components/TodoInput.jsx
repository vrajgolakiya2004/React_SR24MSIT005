// Text field + Add button.
// User types todo name and clicks Add.
// Calls addTodo reducer to store new todo.

import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../todosSlice'
import { Form, Button, InputGroup } from 'react-bootstrap'

function TodoInput() {
  const [name, setName] = useState('')
  const dispatch = useDispatch()

  const handleAdd = () => {
    if (name.trim() === '') return
    dispatch(addTodo(name))
    setName('')
  }

  return (
    <InputGroup className="mb-3">
      <Form.Control
        type="text"
        placeholder="Enter Your ToDo..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Button onClick={handleAdd} variant="primary">
        Add
      </Button>
    </InputGroup>
  )
}

export default TodoInput
