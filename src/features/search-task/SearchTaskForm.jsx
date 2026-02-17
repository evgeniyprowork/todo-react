import Field from "@/shared/ui/Field";
import {useContext} from "react";
import {TasksContext} from "@/entities/todo";

const searchTaskForm = (props) => {
  const {styles} = props

  const {
    searchQuery,
    setSearchQuery,
  } = useContext(TasksContext)

  return (
    <form
      className={styles.form}
      onSubmit={(e) => e.preventDefault()} // onSubmit={(e) => e.preventDefault()} чтобы при клике на Enter не перезагружалась страница
    >
      <Field
        className={styles.field}
        label="Search task"
        id="search-task"
        type="search"
        value={searchQuery}
        onInput={(event) => setSearchQuery(event.target.value)}
      />
    </form>
  )
}

export default searchTaskForm