import { useState } from "react";
import Greeting from "./Greeting";
import NameChangeButton from "./NameChangeButton";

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
        </div>

    )
}

export default Container

