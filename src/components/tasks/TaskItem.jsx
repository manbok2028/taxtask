import { Link } from 'react-router'
import Card from '../ui/Card'

function TaskItem({ task }) {
  return (
    <Card title={task.title}>
      <p>
        {task.client_name} · {task.tax_type}
      </p>
      <p>
        신고기한: {task.due_date} · 상태: {task.status}
      </p>
      <Link to={`/tasks/${task.id}`}>상세 보기</Link>
    </Card>
  )
}

export default TaskItem