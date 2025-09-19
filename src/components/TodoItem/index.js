import {useState} from 'react'
import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodo, updateTodo, toggleComplete} = props
  const {id, title, isCompleted} = todoDetails

  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(title)

  const onDeleteTodo = () => {
    deleteTodo(id)
  }

  const onEditClick = () => {
    if (isEditing) {
      updateTodo(id, editedTitle)
    }
    setIsEditing(prev => !prev)
  }

  const onChangeTitle = event => {
    setEditedTitle(event.target.value)
  }

  const onToggleComplete = () => {
    toggleComplete(id)
  }

  return (
    <li className="list-container">
      <div className="textField">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={onToggleComplete}
          className="checkbox"
        />

        {isEditing ? (
          <input
            type="text"
            value={editedTitle}
            onChange={onChangeTitle}
            className="edit-input"
          />
        ) : (
          <p className={`title ${isCompleted ? 'completed' : ''}`}>{title}</p>
        )}
      </div>
      <div>
        <button type="button" className="delete-btn" onClick={onDeleteTodo}>
          Delete
        </button>
        <button
          type="button"
          className={`edit-btn ${isEditing ? 'save' : ''}`}
          onClick={onEditClick}
        >
          {isEditing ? 'Save' : 'Edit'}
        </button>
      </div>
    </li>
  )
}

export default TodoItem
