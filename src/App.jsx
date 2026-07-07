import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function RPS() {
  const choices = [
    { id: 0, name: "Batu", emoji: "🪨" },
    { id: 1, name: "Gunting", emoji: "✂️" },
    { id: 2, name: "Kertas", emoji: "📄" },
  ];

  const [computerChoices, setComputerChoices] = useState("");
  const [playerChoices, setPlayerChoices] = useState("");
  const [winner, setWinner] = useState("");

  function play(choice){
    setPlayerChoices(choice);
    const randomIndex = Math.floor(Math.random() * choices.length);
    const computer = choices[randomIndex];
    setComputerChoices(computer);
    const result = getWinner(choice, computer);
    setWinner(result);
  }

  function getWinner(player, computer) {
    if (player.id === computer.id) return "Draw";

    if (
      (player.name === "Batu" && computer.name === "Gunting") ||
      (player.name === "Kertas" && computer.name === "Batu") ||
      (player.name === "Gunting" && computer.name === "Kertas")
    ) {
      return "Player Won";
    }

    return "Computer Won";
  }

  return (
    <>
    <h1>Rock Paper Scissor</h1>
    <div>
      {choices.map ((choice)=>(
        <button
          key={choice.id}
          onClick={()=>play(choice)}
        >
          <h3>{choice.emoji}</h3>
          <p>{choice.name}</p>
        </button>
      ))}
    </div>

    <hr/>

    <h3>Results</h3>
    <p>
      Player:
      {playerChoices && `${playerChoices.emoji} ${playerChoices.name}`}
    </p>
    <p>
      Computer:
      {computerChoices && `${computerChoices.emoji} ${computerChoices.name}`}
    </p>
    <h2>{winner}</h2>
    </>
  )
}

export default RPS
