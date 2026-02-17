import AddTaskForm from "@/features/add-task";
import SearchTaskForm from "@/features/search-task";
import TodoInfo from "@/features/stats";
import {TodoList} from "@/entities/todo";
import Button from "@/shared/ui/Button";
import {TasksContext} from "@/entities/todo";
import {useContext} from "react";
import styles from "./Todo.module.scss";

const Todo = () => {
  console.log('Todo render');

  const {firstIncompleteTaskRef} = useContext(TasksContext)

  {/*
  почему название => onSearchInput ?
    1) on - обычно такие обработчики с таким префиксом
    2) Search - к какому элементу цепляется
    3) Input - какое событие будет отслеживаться
  */
  }
  return (
    <div className={styles.todo}>
      <h1 className={styles.title}>To Do List</h1>
      <AddTaskForm styles={styles} />
      <SearchTaskForm styles={styles} />
      <TodoInfo styles={styles} />
      <Button onClick={() => firstIncompleteTaskRef.current.scrollIntoView({behavior: 'smooth'})}>
        Show first incomplete task
      </Button>
      <TodoList styles={styles} />
    </div>
  );
};

export default Todo;