import { useEffect, useState } from 'react'
import { fetchTasks } from '../lib/taskApi'

export function useTasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    let ignore = false

    fetchTasks()
      .then((data) => {
        if (!ignore) setTasks(data)
      })
      .catch((err) => {
        if (!ignore) setError(err)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [reloadCount])

  function reload() {
    setLoading(true)
    setError(null)
    setReloadCount((count) => count + 1)
  }

  return { tasks, loading, error, reload }
}