import TaskForm from './pages/taskform'
import Tasks from './components/tasks/tasks'
import './App.css'

function App() {
 

  return (
    <div className="app-container">
      <h1 className="app-title">Task List App</h1>
      <TaskForm />
      <Tasks />
    </div>
  )
}

export default App
