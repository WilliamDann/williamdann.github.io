import { useState } from 'react'
import { Analysis, ChessContext } from 'chessboard'
import './TournamentAnalysis.css'

type Props = {
  menuOpen: boolean
}

const FREE_ANALYSIS_ID = 'free-analysis'

const tournamentFiles = import.meta.glob('./tournaments/*.pgn', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

const tournaments = Object.entries(tournamentFiles)
  .map(([id, pgn]) => ({
    id,
    pgn,
    name: id.split('/').at(-1)?.replace(/\.pgn$/i, '').replace(/[-_]+/g, ' ') ?? id,
  }))
  .sort((a, b) => a.name.localeCompare(b.name))

export default function TournamentAnalysis({ menuOpen }: Props) {
  const [selectedId, setSelectedId] = useState(FREE_ANALYSIS_ID)
  const selected = tournaments.find(tournament => tournament.id === selectedId)
  const analysisId = selected?.id ?? FREE_ANALYSIS_ID

  return (
    <div className={`graph-paper tournament-analysis${menuOpen ? ' menu-open' : ''}`}>
      <header className="tournament-analysis-header">
        <div>
          <h1>Tournament Analysis</h1>
          <p>Start from a blank game or browse tournament games, including PGN comments and variations.</p>
        </div>
      </header>

      <section className="tournament-analysis-picker-panel" aria-label="Choose an analysis">
        <label className="tournament-analysis-picker">
          Game
          <select value={selectedId} onChange={event => setSelectedId(event.target.value)}>
            <option value={FREE_ANALYSIS_ID}>Free analysis</option>
            {tournaments.map(tournament => (
              <option key={tournament.id} value={tournament.id}>{tournament.name}</option>
            ))}
          </select>
        </label>
      </section>

      <ChessContext key={analysisId} pgn={selected?.pgn ?? ''}>
        <Analysis />
      </ChessContext>
    </div>
  )
}
