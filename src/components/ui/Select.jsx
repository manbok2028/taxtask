function Select({ id, label, options, error, ...rest }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} name={id} aria-invalid={Boolean(error)} {...rest}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p role="alert">{error}</p>}
    </div>
  )
}

export default Select