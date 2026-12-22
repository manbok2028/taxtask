function Button({ children, type = 'button', loading = false, disabled = false, onClick }) {
  return (
    <button type={type} disabled={disabled || loading} onClick={onClick}>
      {loading ? '처리 중...' : children}
    </button>
  )
}

export default Button