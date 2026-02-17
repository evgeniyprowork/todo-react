import {useRef} from "react";

const useIncompleteTaskScroll = (tasks) => {
  // для того чтобы показать первую незавершённую задачу при клике на кнопку "Show first incomplete task"
  const firstIncompleteTaskRef = useRef(null)
  const firstIncompleteTaskId = tasks.find(({isDone}) => !isDone)?.id

  return {
    firstIncompleteTaskRef,
    firstIncompleteTaskId,
  }
}

export default useIncompleteTaskScroll;