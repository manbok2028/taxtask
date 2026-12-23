import { useNavigate } from 'react-router'
import TaskForm from '../components/tasks/TaskForm'
import { createTask } from '../lib/taskApi'

function TaskNewPage() {
  const navigate = useNavigate()

  async function handleCreate(values) {
    const task = await createTask(values)
    navigate(`/tasks/${task.id}`, { state: { message: '업무가 등록되었습니다.' } })
  }

  return (
    <>
      <h2>업무 등록</h2>
      <TaskForm submitLabel="등록" onSubmit={handleCreate} />
    </>
  )
}

export default TaskNewPage