import { useState } from 'react'

function Notice({ message }) {
  const [visible, setVisible] = useState(true)

  if (!message || !visible) return null

  return (
    <p role="status">
      ✅ {message}{' '}
      <button type="button" onClick={() => setVisible(false)}>
        닫기
      </button>
    </p>
  )
}

export default Notice