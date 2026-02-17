import {memo, useContext, useMemo} from "react";
import {TasksContext} from "@/entities/todo";

const TodoInfo = (props) => {
  console.log('TodoInfo render');

  const {styles} = props;

  const {
    tasks,
    deleteAllTasks,
  } = useContext(TasksContext)

  const total = tasks.length
  const hasTasks = total > 0
  const done = useMemo(() => {
    return tasks.filter(({isDone}) => isDone).length
  }, [tasks])

  return (
    <div className={styles.info}>
      <div className={styles.totalTasks}>
        Done {done} from {total}
      </div>
      { hasTasks && (
        <button
          className={styles.deleteAllButton}
          type="button"
          onClick={deleteAllTasks}
        >
          Delete all
        </button>
      ) }
    </div>
  );
};

// memo - это функция высшего порядка которая позволяет оптимизировать рендер компонента, если его пропсы не изменились, то компонент не будет перерисовываться, а если изменились то будет перерисовываться, это может быть полезно для оптимизации производительности, особенно если компонент рендерится часто и его пропсы не изменяются часто
export default memo(TodoInfo);