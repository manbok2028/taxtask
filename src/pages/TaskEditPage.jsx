import { useParams } from 'react-router'

function TaskEditPage() {
  const { id } = useParams()

  return <h2>업무 수정: {id}번</h2>
}

export default TaskEditPage