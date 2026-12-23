import { Link, useParams } from 'react-router'
import { useTask } from '../hooks/useTask'
import Card from '../components/ui/Card'
import Loading from '../components/ui/Loading'
import ErrorState from '../components/ui/ErrorState'
import EmptyState from '../components/ui/EmptyState'

function TaskDetailPage() {
  const { id } = useParams()
  const { task, loading, error, reload } = useTask(id)

  if (loading) return <Loading />
  if (error) return <ErrorState onRetry={reload} />
  if (!task) {
    return (
      <EmptyState message="해당 업무가 없습니다.">
        <Link to="/tasks">목록으로</Link>
      </EmptyState>
    )
  }

  return (
    <Card title={task.title}>
      <p>고객명: {task.client_name}</p>
      <p>세목: {task.tax_type}</p>
      <p>신고기한: {task.due_date}</p>
      <p>상태: {task.status}</p>
      <p>메모: {task.memo || '없음'}</p>
      <Link to={`/tasks/${task.id}/edit`}>수정하기</Link>
      {' | '}
      <Link to="/tasks">목록으로</Link>
    </Card>
  )
}

export default TaskDetailPage