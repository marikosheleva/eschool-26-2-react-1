import { useState } from "react";
import Greeting from "./Greeting";
import NameChangeButton from "./NameChangeButton";
import Card from "./Card";

const names = [
    'Михаил', 'Матвей', 'Виктория', 'Алина', 
    'Есения', 'Глеб', 'Ясмина', 'Вадим', 'Элина', 
    'Альберт', 'Сергей', 'Алёна', 'Марк', 'Василиса', 
    'Денис', 'Елизавета', 'Вероника', 'Анна'
]

function getRandomName(excludeName) {
    const availableNames = names.filter((el) => el !== excludeName);
    const randomIndex = Math.floor(Math.random() * availableNames.length);
    return availableNames[randomIndex]
}

function Container(){
    const [name, setName] = useState(()=>getRandomName());
    const [isChanged, setIsChanged] = useState(false);

    function handleNameChange() {
        setName((prevName) => getRandomName(prevName));
        setIsChanged(true);
    }

    return (
        <div>
            <Greeting name={name} isChanged={isChanged} />
            <NameChangeButton onNameChange={handleNameChange} />
            <div style={{
                display: 'flex',
                gap: '16px',
                marginTop: '24px',
            }}>
            <Card title="Космос" description="О звёздах" bgColor="#ffe4e6">
                <button type="button">Подробнее</button>
            </Card>

            <Card title="Природа" description="О лесах" bgColor="#dcfce7">
                <span>Новое</span>
            </Card>

            <Card title="Океан" description="О глубине" bgColor="#e0f2fe" />

            <Card title="История" description="О древности" bgColor="#fef3c7">
                <a href="#history">Читать статью</a>
            </Card>

            <Card title="Наука" description="Об открытиях" bgColor="#f3e8ff">
                <ul>
                    <li>Физика</li>
                    <li>Химия</li>
                </ul>
            </Card>

            <Card title="Искусство" description="О живописи" bgColor="#ffedd5" />
      
            </div>
        </div>

    )
}

export default Container

