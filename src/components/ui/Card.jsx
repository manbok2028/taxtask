function Card({ title, children }) {
  return (
    <article>
      {title && <h3>{title}</h3>}
      {children}
    </article>
  )
}

export default Card