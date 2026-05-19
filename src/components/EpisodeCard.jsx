export default function EpisodeCard({ episode, onClick }) {
  return (
    <button className="episode-card clickable-card" onClick={() => onClick(episode)}>
      <div className="episode-icon">🎬</div>
      <div>
        <h3>{episode.name}</h3>
        <p><b>Episode:</b> {episode.episode}</p>
        <p><b>Tanggal rilis:</b> {episode.air_date}</p>
        <p><b>Karakter:</b> {episode.characters.length}</p>
        <small>Klik untuk detail /episode/{episode.id} →</small>
      </div>
    </button>
  )
}
