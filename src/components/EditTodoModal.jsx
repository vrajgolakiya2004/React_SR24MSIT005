// Popup window (modal).
// Allows editing an existing todo’s name.
// Uses updateTodoName reducer.

import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateTodoName } from '../todosSlice'
import { Modal, Button, Form } from 'react-bootstrap'

function EditTodoModal({ todo, onHide }) {
  const [newName, setNewName] = useState(todo.name)
  const dispatch = useDispatch()

  const handleSave = () => {
    if (newName.trim() !== '') {
      dispatch(updateTodoName({ id: todo.id, newName }))
    }
    onHide()
  }

  return (
    <Modal show={true} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Edit Todo Name</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form.Control
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Edit
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default EditTodoModal
