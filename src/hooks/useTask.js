import { useEffect, useState } from 'react'
import { fetchTask } from '../lib/taskApi'

export function useTask(id) {
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState({ key: null, task: null, error: null })
  const key = `${id}-${reloadCount}`

  useEffect(() => {
    let ignore = false

    fetchTask(id)
      .then((task) => {
        if (!ignore) setResult({ key, task, error: null })
      })
      .catch((error) => {
        if (!ignore) setResult({ key, task: null, error })
      })

    return () => {
      ignore = true
    }
  }, [id, key])

  return {
    task: result.task,
    error: result.key === key ? result.error : null,
    loading: result.key !== key,
    reload: () => setReloadCount((count) => count + 1),
  }
}