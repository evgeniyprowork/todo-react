import {memo, useContext} from "react";
import {TasksContext} from "@/entities/todo";
import RouterLink from "@/shared/ui/RouterLink";
import styles from "./TodoItem.module.scss";

const TodoItem = (props) => {
  console.log('TodoItem render');

  const {
    className = '',
    id,
    title,
    isDone,
  } = props;

  const {
    firstIncompleteTaskRef,
    firstIncompleteTaskId,
    deleteTask,
    toggleTaskComplete,
    disappearingTaskId,
    appearingTaskId,
  } = useContext(TasksContext)

  return (
    <li
      className={`
        ${styles.todoItem} 
        ${className} 
        ${disappearingTaskId === id ? styles.isDisappearing : ''}
        ${appearingTaskId === id ? styles.isAppearing : ''}
      `}
      ref={id === firstIncompleteTaskId ? firstIncompleteTaskRef : null}
    >
      {/*
        1) аттрибут readOnly если не собираемся управлять этим полем сейчас
        2) а если собираемся то нужно юзать onChange
      */}
      <input
        className={styles.checkbox}
        id={id}
        type="checkbox"
        checked={isDone}
        onChange={(event) => toggleTaskComplete(id, event.target.checked)}
      />
      <label
        className={`${styles.label} visually-hidden`}
        htmlFor={id}
      >
        {title}
      </label>
      <RouterLink
        to={`/tasks/${id}`}
        aria-label="Task detail page"
      >
        {title}
      </RouterLink>
      <button
        className={styles.deleteButton}
        aria-label="Delete"
        title="Delete"
        onClick={() => deleteTask(id)}
      >
        {/* @formatter:off */}
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 5L5 15M5 5L15 15" stroke="#757575" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {/* @formatter:on */}
      </button>
    </li>
  );
};

export default memo(TodoItem);