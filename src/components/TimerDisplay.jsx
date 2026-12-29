function TimerDisplay({ seconds }) {

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    const formattedTime = `${formattedMinutes}:${formattedSeconds}`;

    return (
        <div style={{ 
            fontSize: '40px', 
            fontWeight: 'bold', 
            fontFamily: 'monospace' }}>
            {formattedTime}
        </div>
    );
}

export default TimerDisplay;