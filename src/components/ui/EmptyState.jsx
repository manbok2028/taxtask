function EmptyState({ message = '표시할 데이터가 없습니다.', children }) {
  return (
    <div>
      <p>{message}</p>
      {children}
    </div>
  )
}

export default EmptyState