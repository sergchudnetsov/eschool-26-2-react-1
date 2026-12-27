export default function Greeting({ name, changed }) {
  return <p>{changed ? 'Привет, у тебя поменялось имя, теперь ты ' : 'Привет, '}{name}!</p>
}
