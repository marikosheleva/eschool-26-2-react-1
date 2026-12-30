import { useState, useEffect } from 'react';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';

const step = 5;

function Timer() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (!isRunning) {
            return;
        }

        const intervalId = setInterval(() => {
            setSeconds((s) => s + 1);
        }, 1000);

        return () => {
             clearInterval(intervalId);
        };
    }, [isRunning]);

    function handleToggle() {
        setIsRunning((prev) => !prev);
    }

    function handleBack() {
        setSeconds((s) => Math.max(0, s - step));
    }

    function handleForward() {
        setSeconds((s) => s + step);
    }

    function handleReset() {
        setIsRunning(false);
        setSeconds(0);
    }

    return (
        <section style={{ marginTop: '40px' }}>
            <h2>Таймер</h2>
            <TimerDisplay seconds={seconds} />
            <TimerControls
                isRunning={isRunning}
                onToggle={handleToggle}
                onBack={handleBack}
                onForward={handleForward}
                onReset={handleReset}
            />
        </section>
    );
}

export default Timer;