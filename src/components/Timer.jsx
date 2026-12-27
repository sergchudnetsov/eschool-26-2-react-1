import { useEffect, useState } from 'react'
import TimerDisplay from './TimerDisplay'
import TimerControls from './TimerControls'
export default function Timer() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setRunning] = useState(false)
  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => setSeconds(s => s + 1), 1000)
    return () => clearInterval(interval)
  }, [isRunning])
  return <section><h2>Таймер чтения</h2><TimerDisplay seconds={seconds} />
    <TimerControls isRunning={isRunning} onToggle={() => setRunning(v => !v)}
      onBack={() => setSeconds(s => Math.max(0, s - 5))} onForward={() => setSeconds(s => s + 5)} /></section>
}
