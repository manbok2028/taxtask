function Input({ id, label, error, ...rest }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} aria-invalid={Boolean(error)} {...rest} />
      {error && <p role="alert">{error}</p>}
    </div>
  )
}

export default Input