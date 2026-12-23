import { Link, useNavigate, useParams } from 'react-router'
import TaskForm from '../components/tasks/TaskForm'
import Loading from '../components/ui/Loading'
import ErrorState from '../components/ui/ErrorState'
import EmptyState from '../components/ui/EmptyState'
import { useTask } from '../hooks/useTask'
import { updateTask } from '../lib/taskApi'

function TaskEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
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

  const initialValues = {
    title: task.title,
    client_name: task.client_name,
    tax_type: task.tax_type,
    due_date: task.due_date,
    status: task.status,
    memo: task.memo ?? '',
  }

  async function handleUpdate(values) {
    await updateTask(id, values)
    navigate(`/tasks/${id}`, { state: { message: '업무가 수정되었습니다.' } })
  }

  return (
    <>
      <h2>업무 수정</h2>
      <TaskForm
        key={task.id}
        initialValues={initialValues}
        submitLabel="수정 저장"
        onSubmit={handleUpdate}
      />
    </>
  )
}

export default TaskEditPage