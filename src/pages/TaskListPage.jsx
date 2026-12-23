import { useState } from 'react'
import { Link } from 'react-router'
import { useTasks } from '../hooks/useTasks'
import TaskList from '../components/tasks/TaskList'
import TaskFilter from '../components/tasks/TaskFilter'
import Loading from '../components/ui/Loading'
import ErrorState from '../components/ui/ErrorState'
import EmptyState from '../components/ui/EmptyState'

function TaskListPage() {
  const { tasks, loading, error, reload } = useTasks()
  const [filters, setFilters] = useState({ keyword: '', tax_type: '전체', status: '전체' })

  function handleChange(event) {
    const { name, value } = event.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  if (loading) return <Loading />
  if (error) return <ErrorState onRetry={reload} />
  if (tasks.length === 0) {
    return (
      <EmptyState>
        <Link to="/tasks/new">업무 등록하기</Link>
      </EmptyState>
    )
  }

  const taxTypes = [...new Set(tasks.map((task) => task.tax_type))]
  const filteredTasks = tasks.filter(
    (task) =>
      task.client_name.includes(filters.keyword.trim()) &&
      (filters.tax_type === '전체' || task.tax_type === filters.tax_type) &&
      (filters.status === '전체' || task.status === filters.status),
  )

  return (
    <>
      <h2>업무 목록</h2>
      <TaskFilter filters={filters} taxTypes={taxTypes} onChange={handleChange} />
      {filteredTasks.length === 0 ? (
        <EmptyState message="조건에 맞는 업무가 없습니다." />
      ) : (
        <TaskList tasks={filteredTasks} />
      )}
    </>
  )
}

export default TaskListPage