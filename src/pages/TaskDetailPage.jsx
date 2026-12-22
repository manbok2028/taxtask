import { Link, useParams } from 'react-router'

function TaskDetailPage() {
  const { id } = useParams()

  return (
    <>
      <h2>업무 상세: {id}번</h2>
      <Link to={`/tasks/${id}/edit`}>수정하기</Link>
    </>
  )
}

export default TaskDetailPage