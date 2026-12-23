import { Link } from 'react-router'
import { useTasks } from '../hooks/useTasks'
import TaskList from '../components/tasks/TaskList'
import Loading from '../components/ui/Loading'
import ErrorState from '../components/ui/ErrorState'
import EmptyState from '../components/ui/EmptyState'

function TaskListPage() {
  const { tasks, loading, error, reload } = useTasks()

  if (loading) return <Loading />
  if (error) return <ErrorState onRetry={reload} />
  if (tasks.length === 0) {
    return (
      <EmptyState>
        <Link to="/tasks/new">업무 등록하기</Link>
      </EmptyState>
    )
  }

  return (
    <>
      <h2>업무 목록</h2>
      <TaskList tasks={tasks} />
    </>
  )
}

export default TaskListPage