import React, { Children, useState } from 'react'
import { FaHandRock } from "react-icons/fa";
import { FaHandPaper } from "react-icons/fa";
import { FaHandScissors } from "react-icons/fa";

import toast from 'react-hot-toast'

function MainGame() {

    const choices = ["rock", "paper", "scissors"];

    const [chance, setChance] = useState(0);
    const [inputValue, setInputValue] = useState('')

    const [userChoice, setUserChoice] = useState('rock')
    const [ComputerChoice, setComputerChoice] = useState('rock')

    const [userScore, setUserScore] = useState(0)
    const [ComputerScore, setComputerScore] = useState(0)

    const [result, setResult] = useState('')


    const HandleGame = (choice) => {
        if (chance === 0) return;

        const compChoice = choices[Math.floor(Math.random() * 3)];

        setComputerChoice(compChoice);
        setUserChoice(choice)
        const gameResult = getResult(choice, compChoice)
        setResult(gameResult)

    }

    const getResult = (user, comp) => {

        let newUserScore = userScore;
        let newComputerScore = ComputerScore;
        let newChance = chance - 1;

        setChance(prev => prev - 1);

        if (
            (user === "rock" && comp === "scissors") ||
            (user === "paper" && comp === "rock") ||
            (user === "scissors" && comp === "paper")
        ) {
            newUserScore = userScore + 1;
            setUserScore(prev => prev + 1);
        } else {
            newComputerScore = ComputerScore + 1;
            setComputerScore(prev => prev + 1);
        }

        if (newChance == 0) {
            if (newUserScore > newComputerScore) {
                return "You Win";
            }

            else if (newComputerScore > newUserScore) {
                return "Computer Wins";
            }
            else {
                return " Draw";
            }
        }

    };


    return (
        <div className='min-h-screen flex flex-col items-center justify-center gap-10 px-4'>

            {/* INPUT */}
            <div className='flex flex-col items-center gap-3'>
                <h1 className='text-white font-semibold text-xl tracking-wide'>
                    Number of Chances
                </h1>

                <div className='flex items-center gap-3 bg-yellow-100 px-4 py-2 rounded-xl shadow-lg'>

                    <input
                        type="number"
                        placeholder='3, 5, 7...'
                        className='text-black outline-none w-24 text-center bg-transparent font-semibold'
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                    />

                    <button
                        className='bg-yellow-500 hover:bg-yellow-600 active:scale-95 text-white px-5 py-2 rounded-lg font-semibold transition'
                        onClick={() => {
                            const value = Number(inputValue);

                            if (value <= 0) {
                                toast.error("Enter valid number");
                                return;
                            }

                            // reset game properly
                            setChance(value);
                            setUserScore(0);
                            setComputerScore(0);
                            setResult('');
                            setUserChoice('rock');
                            setComputerChoice('rock');
                        }}
                    >
                        Start
                    </button>

                </div>
            </div>

            {/* GAME */}
            {chance > 0 && (
                <div className='flex flex-col items-center gap-10'>

                    {/* SCOREBOARD */}
                    <div className='flex gap-24'>
                        <div className='flex flex-col items-center text-white'>
                            <p className='text-lg'>You</p>
                            <div className='bg-green-900 text-3xl text-yellow-400 rounded-md px-6 py-2 mt-1 shadow'>
                                {userScore}
                            </div>
                        </div>

                        <div className='flex flex-col items-center text-white'>
                            <p className='text-lg'>Computer</p>
                            <div className='bg-green-900 text-3xl text-yellow-400 rounded-md px-6 py-2 mt-1 shadow'>
                                {ComputerScore}
                            </div>
                        </div>
                    </div>

                    {/* HANDS */}
                    <div className='flex items-center justify-center gap-20'>

                        {/* USER */}
                        <div className='flex flex-col items-center gap-4'>
                            <h2 className='text-white font-semibold'>You</h2>

                            <div className='bg-green-600 rounded-xl p-10 flex justify-center items-center shadow-lg'>
                                {userChoice === "rock" && <FaHandRock className='text-7xl text-white' />}
                                {userChoice === "paper" && <FaHandPaper className='text-7xl text-white' />}
                                {userChoice === "scissors" && <FaHandScissors className='text-7xl text-white rotate-90' />}
                            </div>

                            <div className='flex gap-3'>
                                {choices.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => HandleGame(item)}
                                        className='px-4 py-2 bg-green-600 hover:bg-green-700 active:scale-95 text-white rounded-md font-semibold transition'
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* VS */}
                        <div className='text-white text-3xl font-bold'>
                            VS
                        </div>

                        {/* COMPUTER */}
                        <div className='flex flex-col items-center gap-4'>
                            <h2 className='text-white font-semibold'>Computer</h2>

                            <div className='bg-green-600 rounded-xl p-10 flex justify-center items-center shadow-lg'>
                                {ComputerChoice === "rock" && <FaHandRock className='text-7xl text-white' />}
                                {ComputerChoice === "paper" && <FaHandPaper className='text-7xl text-white' />}
                                {ComputerChoice === "scissors" && <FaHandScissors className='text-7xl text-white rotate-90' />}
                            </div>
                        </div>

                    </div>

                </div>
            )}

            {/* RESULT */}
            {result && (
                <div className='flex flex-col items-center gap-4'>
                    <h1 className='text-3xl text-yellow-400 font-bold'>
                        {result}
                    </h1>

                    <button
                        className='bg-yellow-600 hover:bg-yellow-700 active:scale-95 px-6 py-2 rounded-lg text-white font-semibold transition'
                        onClick={() => {
                            setComputerScore(0);
                            setUserScore(0);
                            setComputerChoice('rock');
                            setUserChoice('rock');
                            setResult('');
                            setChance(0);
                            setInputValue('');
                        }}
                    >
                        Start New Game
                    </button>
                </div>
            )}

        </div>
    )
}

export default MainGame