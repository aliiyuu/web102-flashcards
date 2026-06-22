import { useState } from 'react'
import './App.css'

const cards = [
  {
    question: 'How many hours a day do cats sleep on average?',
    answer: 'Around 12–16 hours a day! 😴',
  },
  {
    question: 'What is a group of cats called?',
    answer: 'A "clowder" of cats. 🐈🐈‍⬛',
  },
  {
    question: 'How many toes does a typical cat have?',
    answer: '18, five on each front paw and four on each back paw. 🐾',
  },
  {
    question: "What is a cat's nose print compared to in humans?",
    answer: "A fingerprint; every cat's nose is unique! 👃",
  },
  {
    question: 'Can cats taste sweetness?',
    answer: 'No! Cats lack the taste receptors for sweet flavors. 🍬',
  },
  {
    question: 'How fast can a domestic cat run?',
    answer: 'Up to about 30 mph (48 km/h) in short bursts. 💨',
  },
  {
    question: 'Why do cats purr?',
    answer: 'To show contentment, but also to self-soothe and heal. 💛',
  },
  {
    question: 'How high can a cat jump?',
    answer: 'Up to about 6 times their own body length! 🦘',
  },
]

function App() {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const currentCard = cards[index]

  function handleFlip() {
    setFlipped((prev) => !prev)
  }

  function handleNext() {
    let nextIndex = index
    // pick a random card that isn't the current one
    while (nextIndex === index && cards.length > 1) {
      nextIndex = Math.floor(Math.random() * cards.length)
    }
    setIndex(nextIndex)
    setFlipped(false)
  }

  return (
    <main className="app">
      <header className="header">
        <h1>🐱 Purrfect Cat Facts</h1>
        <p className="description">
          Flip through adorable cat facts and test what you know! Click a card
          to reveal the answer, then grab a random new one.
        </p>
        <p className="count">Total cards: {cards.length}</p>
      </header>

      <div
        className={`card ${flipped ? 'flipped' : ''}`}
        onClick={handleFlip}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleFlip()}
      >
        <div className="card-inner">
          <div className="card-face card-front">
            <span className="card-label">Question</span>
            <p className="card-text">{currentCard.question}</p>
            <span className="hint">Click to flip 🐾</span>
          </div>
          <div className="card-face card-back">
            <span className="card-label">Answer</span>
            <p className="card-text">{currentCard.answer}</p>
            <span className="hint">Click to flip back 🐾</span>
          </div>
        </div>
      </div>

      <button type="button" className="next-btn" onClick={handleNext}>
        Next card →
      </button>
    </main>
  )
}

export default App
