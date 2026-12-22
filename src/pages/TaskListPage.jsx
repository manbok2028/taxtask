import { Link } from 'react-router'

function TaskListPage() {
  return (
    <>
      <h2>업무 목록</h2>
      <Link to="/tasks/1">예시 업무 1 보기</Link>
    </>
  )
}

export default TaskListPage