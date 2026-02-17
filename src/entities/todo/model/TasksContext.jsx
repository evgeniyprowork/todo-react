import {createContext, useMemo} from 'react';
import useTasks from "./useTasks.js";
import useIncompleteTaskScroll from "./useIncompleteTaskScroll.js";

export const TasksContext = createContext({});

export const TasksProvider = (props) => {
  const {children} = props;

  // useTasks() - это кастомный хук который содержит всю логику для работы с задачами, он возвращает все необходимые данные и функции для работы с задачами, которые мы будем использовать в наших компонентах, таких как TodoList, TodoInfo, AddTaskForm, SearchTaskForm
  const {
    // For TodoList and TodoInfo
    tasks,
    filteredTasks,
    deleteTask,
    deleteAllTasks,
    toggleTaskComplete,

    // For AddTaskForm
    addTask,
    newTaskInputRef,

    // For SearchTaskForm
    searchQuery,
    setSearchQuery,

    disappearingTaskId,
    appearingTaskId,
  } = useTasks()

  const {
    firstIncompleteTaskRef,
    firstIncompleteTaskId,
  } = useIncompleteTaskScroll(tasks)

  const value = useMemo(() => ({
    // For TodoList and TodoInfo
    tasks,
    filteredTasks,
    deleteTask,
    deleteAllTasks,
    toggleTaskComplete,

    // For AddTaskForm
    addTask,
    newTaskInputRef,

    // For SearchTaskForm
    searchQuery,
    setSearchQuery,

    disappearingTaskId,
    appearingTaskId,

    firstIncompleteTaskRef,
    firstIncompleteTaskId,
  }), [
    // For TodoList and TodoInfo
    tasks,
    filteredTasks,
    deleteTask,
    deleteAllTasks,
    toggleTaskComplete,

    // For AddTaskForm
    addTask,
    newTaskInputRef,

    // For SearchTaskForm
    searchQuery,
    setSearchQuery,

    disappearingTaskId,
    appearingTaskId,

    firstIncompleteTaskRef,
    firstIncompleteTaskId,
  ])

  return (
    // данные забираются из useTasks() которые там деструктуризируются и передаются в value, который будет доступен во всех компонентах, которые будут использовать TasksContext, таких как TodoList, TodoInfo, AddTaskForm, SearchTaskForm
    <TasksContext.Provider value={value}>
      {children}
    </TasksContext.Provider>
  )
}