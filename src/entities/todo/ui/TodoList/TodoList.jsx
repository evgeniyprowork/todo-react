import {memo, useContext} from "react";
import {TodoItem, TasksContext} from "@/entities/todo";

const TodoList = (props) => {
  console.log('TodoList render');

  const {styles} = props

  const {
    tasks,
    filteredTasks,
  } = useContext(TasksContext)

  const hasTasks = tasks.length > 0
  const isEmptyFilteredTasks = filteredTasks?.length === 0

  if (!hasTasks) {
    return <div className="todo__empty-message">There are not tasks yet</div>
  }

    if (hasTasks && isEmptyFilteredTasks) {
    return <div className="todo__empty-message">Tasks not found</div>
    }

  return (
    <ul className={styles.list}>
      {(filteredTasks ?? tasks).map((task) => (
        <TodoItem
          className={styles.item}
          key={task.id}
          {...task}
        />
      ))
      }
    </ul>
  );
};

export default memo(TodoList);