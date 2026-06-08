import React, { useRef, useEffect } from 'react'
import './MoveHistory.css'

export function MoveHistory({ moveHistory }) {
  const scrollRef = useRef(null)

  // Auto-scroll to bottom when new moves are added
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [moveHistory])

  // Group moves into pairs (white, black)
  const movePairs = []
  for (let i = 0; i < moveHistory.length; i += 2) {
    movePairs.push({
      number: Math.floor(i / 2) + 1,
      white: moveHistory[i],
      black: moveHistory[i + 1],
    })
  }

  return (
    <div className="move-history">
      <h3 className="move-history-title">Move History</h3>
      <div className="move-history-scroll" ref={scrollRef}>
        {movePairs.length === 0 ? (
          <p className="no-moves">No moves yet</p>
        ) : (
          <table className="moves-table">
            <thead>
              <tr>
                <th>#</th>
                <th>White</th>
                <th>Black</th>
              </tr>
            </thead>
            <tbody>
              {movePairs.map((pair) => (
                <tr key={pair.number}>
                  <td className="move-number">{pair.number}.</td>
                  <td className="move-notation white-move">{pair.white?.notation || ''}</td>
                  <td className="move-notation black-move">{pair.black?.notation || ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default MoveHistory
