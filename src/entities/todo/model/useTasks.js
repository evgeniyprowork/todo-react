import {useCallback, useEffect, useMemo, useRef, useState, useReducer} from "react";
import taskAPI from "@/shared/api/tasks/index.js";

const tasksReducer = (state, action) => {
  switch (action.type) {
    case 'SET_ALL': {
      return Array.isArray(action.tasks) ? action.tasks : state
    }
    case 'ADD':
      return [...state, action.task]
    case 'TOGGLE_COMPLETE': {
      const { id, isDone } = action

      return state.map(task => {
        return task.id === id ? {...task, isDone} : task
      })
    }
    case 'DELETE':
      return state.filter(task => task.id !== action.id)
    case 'DELETE_ALL':
      return []
    default:
      return state
  }
}

const useTasks = () => {
  // UseState
  const [tasks, dispatch] = useReducer(tasksReducer, [])

  const [searchQuery, setSearchQuery] = useState('')
  const [disappearingTaskId, setDisappearingTaskId] = useState(null)
  const [appearingTaskId, setAppearingTaskId] = useState(null)

  // UseRef
  // для того чтобы при загрузки страницы фокус был на инпуте для добавления новой задачи
  const newTaskInputRef = useRef(null)

  // логику удаления нужно писать в том же месте где находятся и сами Таски
  // useCallback - это хук который позволяет оптимизировать рендер компонента, если его зависимости не изменились, то функция не будет пересоздаваться, а если изменились то будет пересоздаваться, это может быть полезно для оптимизации производительности, особенно если функция передается в дочерние компоненты и эти компоненты рендерятся часто и их пропсы не изменяются часто, в нашем случае функция deleteAllTasks передается в компонент TodoInfo, который рендерится часто и его пропсы не изменяются часто, поэтому мы используем useCallback для оптимизации производительности, а в TodoInfo мы используем MEMO для оптимизации рендера компонента, если его пропсы не изменились, то компонент не будет перерисовываться, а если изменились то будет перерисовываться, это может быть полезно для оптимизации производительности, особенно если компонент рендерится часто и его пропсы не изменяются часто
  const deleteAllTasks = useCallback(
    () => {
      const isConfirmed = window.confirm('Вы уверены что хотите удалить все задачи?')
      if (isConfirmed) {
        taskAPI.deleteAll(tasks)
          .then( () => dispatch({type: 'DELETE_ALL'}))
      }
    }, [tasks])

  const deleteTask = useCallback((taskId) => {
    taskAPI.delete(taskId)
      .then( () => {
        // нужно для того чтобы при удалении таска запускалась анимация исчезновения
        setDisappearingTaskId(taskId)

        setTimeout(() => {
          dispatch({type: 'DELETE', id: taskId})
          // нужно для того чтобы после удаления таска сбрасывать id удаляемого таска, чтобы при удалении другого таска анимация исчезновения запускалась только для него, а не для всех тасков которые были удалены
          setDisappearingTaskId(null)
        }, 400) // 400 - это время анимации, нужно чтобы удалить элемент из списка только после того как анимация закончится


      })
  }, [])

  const toggleTaskComplete = useCallback((taskId, isDone) => {
    taskAPI.toggleComplete(taskId, isDone)
      .then(() => {
        dispatch({type: 'TOGGLE_COMPLETE', id: taskId, isDone})
      })
  }, [])

  const addTask = useCallback((title, callbackAfterAdding) => {
      const newTask = {
        // id: crypto?.randomUUID() ?? Date.now().toString(),
        title,
        isDone: false
      }

      taskAPI.add(newTask)
        .then((createdTask) => {
          dispatch({type: 'ADD', task: createdTask})
          callbackAfterAdding()
          setSearchQuery('')
          newTaskInputRef.current.focus()
          setAppearingTaskId(createdTask.id)
          setTimeout(() => {
            setAppearingTaskId(null)
          }, 400) // 400 - это время анимации, нужно чтобы удалить элемент из списка только после того как анимация закончится
      })
  }, [])

  // это нужно для того чтобы при загрузки страницы фокус был на инпуте для добавления новой задачи
  useEffect(() => {
    newTaskInputRef.current.focus()

    taskAPI.getAll()
      .then((serverTasks) => {
        dispatch({ type: 'SET_ALL', tasks: serverTasks })
      })
  }, []);

  // useMemo - это хук который позволяет оптимизировать рендер компонента, если его зависимости не изменились, то значение не будет пересчитываться, а если изменились то будет пересчитываться, это может быть полезно для оптимизации производительности, особенно если значение используется в дочерних компонентах и эти компоненты рендерятся часто и их пропсы не изменяются часто, в нашем случае значение filteredTasks используется в компоненте TodoList, который рендерится часто и его пропсы не изменяются часто, поэтому мы используем useMemo для оптимизации производительности, а в TodoList мы используем MEMO для оптимизации рендера компонента, если его пропсы не изменились, то компонент не будет перерисовываться, а если изменились то будет перерисовываться, это может быть полезно для оптимизации производительности, особенно если компонент рендерится часто и его пропсы не изменяются часто
  const filteredTasks = useMemo(() => {
    const clearSearchQuery = searchQuery.trim().toLowerCase()

    return clearSearchQuery.length > 0
      ? tasks.filter(({title}) => title.toLowerCase().includes(clearSearchQuery))
      : null
  }, [searchQuery, tasks])

  return {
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
  }
}

export default useTasks;