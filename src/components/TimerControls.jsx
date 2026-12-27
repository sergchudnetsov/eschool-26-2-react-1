export default function TimerControls({ isRunning, onToggle, onBack, onForward }) {
  return <div className="row"><button onClick={onBack}>−5 сек</button>
    <button className="primary" onClick={onToggle}>{isRunning ? 'Стоп' : 'Старт'}</button>
    <button onClick={onForward}>+5 сек</button></div>
}
