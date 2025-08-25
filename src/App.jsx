import { useEffect, useState } from "react";
import './App.css'
import { cardImages } from "./data.js";

function App() {
  const [cards, setCards] = useState([]);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [turns, setTurns] = useState(0);

  const matchSound = new Audio("/sound.mp3")

  let idCounter = 0;
  const shuffleCards = () => {
    const shuffled = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map(card => ({ ...card, id: idCounter++ }));

    setCards(shuffled);
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns(0);
  };

  // handle choice
  const handleChoice = (card) => {
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  };


  // compare 2 selected cards
  useEffect(() => {
    if (choiceOne && choiceTwo) {
      if (choiceOne.src === choiceTwo.src) {
        setCards(prevCards =>
          prevCards.map(c =>
            c.src === choiceOne.src ? { ...c, matched: true } : c
          )
        );
        matchSound.play();
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 800);
      }
    }
  }, [choiceOne, choiceTwo]);

   // reset choices & increase turn
  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns(prev => prev + 1);
  };

  return (
    <>
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold mb-4">🍒 Memory Game</h1>
        <button className="px-4 py-2 bg-blue-500 text-white rounded mb-4 hover:cursor-pointer" onClick={shuffleCards}>
          New Game
        </button>

         <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
          {cards.map(card => (
            <Card
              key={card.id}
              card={card}
              handleChoice={handleChoice}
              flipped={card === choiceOne || card === choiceTwo || card.matched}
            />
          ))}
        </div>
        <p className="mt-4">Turns: {turns}</p>
      </div>
    </>
  )
}


function Card({ card, handleChoice, flipped }) {
  const handleClick = () => {
    if (!flipped) handleChoice(card);
  };

  return (
    <div
      className="w-16 h-16 flex items-center justify-center border rounded-lg cursor-pointer bg-gray-200 text-2xl"
      onClick={handleClick}
    >
      {flipped ? card.src : "❓"}
    </div>
  );
}

export default App;
