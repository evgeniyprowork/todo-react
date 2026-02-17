import Router from "./routing/Router";
import TasksPage from "@/pages/TasksPage";
import TaskPage from "@/pages/TaskPage";
import './styles'


const App = () => {
  console.log('App render');

  const routes = {
    '/': TasksPage,
    '/tasks/:id': TaskPage,
    '*': () => <h1>404 Not Found</h1>
  }

  return (
    <Router routes={routes} />
  )
}

export default App
