export default function TimerDisplay({ seconds }) {
  const format = n => String(n).padStart(2, '0')
  return <p className="clock">{format(Math.floor(seconds / 60))}:{format(seconds % 60)}</p>
}
