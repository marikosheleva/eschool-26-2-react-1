function TimerControls({ isRunning, onToggle, onBack, onForward, onReset }) {
  return (
    <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <button type="button" onClick={onToggle}>
            {isRunning ? 'Стоп' : 'Старт'}
        </button>

        <button type="button" onClick={onBack}>
            −5 сек
        </button>

        <button type="button" onClick={onForward}>
            +5 сек
        </button>

        <button button type="button" onClick={onReset}>
            Сброс
        </button>
    </div>
  );
}

export default TimerControls;