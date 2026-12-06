import { useState } from 'react'
import { Analysis, ChessContext } from 'chessboard'
import './TournamentAnalysis.css'

type Props = {
  menuOpen: boolean
}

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
  const [selectedId, setSelectedId] = useState('')
  const selected = tournaments.find(tournament => tournament.id === selectedId)

  return (
    <div className={`graph-paper tournament-analysis${menuOpen ? ' menu-open' : ''}`}>
      <header className="tournament-analysis-header">
        <div>
          <h1>Tournament Analysis</h1>
          <p>Browse my tournament games, including PGN comments and variations.</p>
        </div>
      </header>

      <section className="tournament-analysis-picker-panel" aria-label="Choose a tournament">
        <label className="tournament-analysis-picker">
          Tournament
          <select value={selectedId} onChange={event => setSelectedId(event.target.value)}>
            <option value="">Choose a tournament…</option>
            {tournaments.map(tournament => (
              <option key={tournament.id} value={tournament.id}>{tournament.name}</option>
            ))}
          </select>
        </label>
      </section>

      {selected ? (
        <ChessContext key={selected.id} pgn={selected.pgn}>
          <Analysis />
        </ChessContext>
      ) : (
        <div className="tournament-analysis-empty">
          {tournaments.length === 0 ? (
            <>
              <h2>No tournament PGNs added yet</h2>
              <p>
                Add annotated <code>.pgn</code> files to <code>src/analysis/tournaments/</code>.
                Each filename becomes a tournament choice, and a file can contain multiple games.
              </p>
            </>
          ) : (
            <p>Choose a tournament above to view its annotated games.</p>
          )}
        </div>
      )}
    </div>
  )
}
