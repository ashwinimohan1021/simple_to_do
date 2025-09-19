import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import TodoItem from '../TodoItem'
import './index.css'

const initialTodosList = [
  {
    id: uuidv4(),
    title: 'Book the ticket for today evening',
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: 'Rent the movie for tomorrow movie night',
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: 'Confirm the slot for the yoga session tomorrow morning',
    isCompleted: false,
  },
  {id: uuidv4(), title: 'Drop the parcel at Bloomingdale', isCompleted: false},
  {id: uuidv4(), title: 'Order fruits on Big Basket', isCompleted: false},
  {id: uuidv4(), title: 'Fix the production issue', isCompleted: false},
  {
    id: uuidv4(),
    title: 'Confirm my slot for Saturday Night',
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: 'Get essentials for Sunday car wash',
    isCompleted: false,
  },
]

class SimpleTodos extends Component {
  state = {
    todosList: initialTodosList,
    title: '',
  }

  deleteTodo = id => {
    const {todosList} = this.state
    const updatedTodosList = todosList.filter(eachTodo => eachTodo.id !== id)
    this.setState({todosList: updatedTodosList})
  }

  updateTodo = (id, newTitle) => {
    this.setState(prevState => {
      const updatedTodosList = prevState.todosList.map(todo =>
        todo.id === id ? {...todo, title: newTitle} : todo,
      )
      return {todosList: updatedTodosList}
    })
  }

  toggleComplete = id => {
    this.setState(prevState => {
      const updatedTodosList = prevState.todosList.map(todo =>
        todo.id === id ? {...todo, isCompleted: !todo.isCompleted} : todo,
      )
      return {todosList: updatedTodosList}
    })
  }

  getTitle = event => {
    this.setState({title: event.target.value})
  }

  addItem = () => {
    const {title} = this.state
    if (title.trim() === '') return

    const parts = title.trim().split(' ')
    const maybeNumber = parseInt(parts[parts.length - 1], 10)

    const newTodos = []
    if (!Number.isNaN(maybeNumber) && maybeNumber > 1) {
      const actualTitle = parts.slice(0, -1).join(' ')
      for (let i = 0; i < maybeNumber; i += 1) {
        newTodos.push({id: uuidv4(), title: actualTitle, isCompleted: false})
      }
    } else {
      newTodos.push({id: uuidv4(), title, isCompleted: false})
    }

    this.setState(prevState => ({
      todosList: [...prevState.todosList, ...newTodos],
      title: '',
    }))
  }

  render() {
    const {todosList, title} = this.state

    return (
      <div className="app-container">
        <div className="simple-todos-container">
          <h1 className="heading">Simple Todos</h1>
          <div>
            <input
              type="text"
              value={title}
              placeholder='Add "Title number" (e.g., Buy milk 3)'
              onChange={this.getTitle}
              className="inputField"
            />
            <button className="add-btn" type="button" onClick={this.addItem}>
              Add
            </button>
          </div>

          <ul className="todos-list">
            {todosList.map(eachTodo => (
              <TodoItem
                key={eachTodo.id}
                todoDetails={eachTodo}
                deleteTodo={this.deleteTodo}
                updateTodo={this.updateTodo}
                toggleComplete={this.toggleComplete}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
