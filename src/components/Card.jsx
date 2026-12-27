export default function Card({ title, description, color, children }) {
  return <article className={'card ' + color}><h3>{title}</h3><p>{description}</p>{children}</article>
}
