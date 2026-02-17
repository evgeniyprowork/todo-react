import Field from "@/shared/ui/Field";
import Button from "@/shared/ui/Button";
import {useContext, useState} from "react";
import {TasksContext} from "@/entities/todo";

const AddTaskForm = (props) => {
  const {styles} = props

  const [newTaskTitle, setNewTaskTitle] = useState('')

  const {
    addTask,
    newTaskInputRef,
  } = useContext(TasksContext)

  const clearNewTaskTitle = newTaskTitle.trim()
  const isNewTaskTitleEmpty = clearNewTaskTitle.length === 0

  const [error, setError] = useState('')

  // без этой функции форма бы отправляла запрос
  const onSubmit = (e) => {
    e.preventDefault();

    if (!isNewTaskTitleEmpty) {
      addTask(clearNewTaskTitle, () => setNewTaskTitle(''))
    }
  }

  const onInput = (event) => {
    const value = event.target.value;
    const clearValue = value.trim()
    const hasOnlySpaces = clearValue.length === 0 && value.length > 0

    setNewTaskTitle(value)
    setError(hasOnlySpaces ? 'The task can not be empty' : '')
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Field
        id="new-task"
        className={styles.field}
        label="New task"
        value={newTaskTitle}
        onInput={onInput}
        ref={newTaskInputRef}
        error={error}
      />
      <Button type="submit" isDisabled={isNewTaskTitleEmpty} >Add</Button>
    </form>
  )
}

export default AddTaskForm