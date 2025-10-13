import { useState } from 'react'

function Square() {
  const [value, setValue] = useState(null)
  return (
    <button className="square" onClick={() => setValue('X')}>
      {value}
    </button>
  )
}

function Board() {
  const status = 'Next player: X'
  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row"><Square /><Square /><Square /></div>
      <div className="board-row"><Square /><Square /><Square /></div>
      <div className="board-row"><Square /><Square /><Square /></div>
    </>
  )
}

export default function Game() {
  return (
    <div className="game">
      <div className="game-board"><Board /></div>
      <div className="game-info"><ol></ol></div>
    </div>
  )
}
