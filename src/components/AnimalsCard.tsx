import animals from '../assets/animals.json';
import MyButton from './MyButton';
import { useState } from 'react';

function AnimalsCard() {
    return (
        <>
            {animals.map((animal) => (
                <p key={index}>
                    {animal.classe === "mamifero" ? "Mamífero" : animal.classe}
                    <p>Peso médio: {animal.peso_medio_kg} kg</p>
                    <MyButton text="Cadastrar" />
                </p>
            ))}
        </>
    );
}

export default AnimalsCard;
