import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useTask } from '../hooks/useTask'
import { deleteTask } from '../lib/taskApi'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Loading from '../components/ui/Loading'
import ErrorState from '../components/ui/ErrorState'
import EmptyState from '../components/ui/EmptyState'

function TaskDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { task, loading, error, reload } = useTask(id)
  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  async function handleDelete() {
    setDeleting(true)
    setDeleteError('')
    try {
      await deleteTask(id)
      navigate('/tasks', { state: { message: '업무가 삭제되었습니다.' } })
    } catch {
      setDeleteError('삭제에 실패했습니다. 다시 시도하세요.')
      setDeleting(false)
    }
  }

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
      {deleteError && <p role="alert">{deleteError}</p>}
      {confirming ? (
        <div>
          <p>정말 삭제할까요? 되돌릴 수 없습니다.</p>
          <Button loading={deleting} onClick={handleDelete}>
            삭제 확인
          </Button>{' '}
          <Button disabled={deleting} onClick={() => setConfirming(false)}>
            취소
          </Button>
        </div>
      ) : (
        <p>
          <Button onClick={() => setConfirming(true)}>삭제</Button>
        </p>
      )}
    </Card>
  )
}

export default TaskDetailPage