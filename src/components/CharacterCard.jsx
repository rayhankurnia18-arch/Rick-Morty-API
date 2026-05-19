export default function CharacterCard({ character, onClick }) {
  const statusClass = character.status === 'Alive'
    ? 'alive'
    : character.status === 'Dead'
      ? 'dead'
      : 'unknown'

  return (
    <button className="character-card clickable-card" onClick={() => onClick(character)}>
      <img src={character.image} alt={character.name} />
      <div className="card-body">
        <h3>{character.name}</h3>
        <p className={`status ${statusClass}`}>
          <span></span>{character.status}
        </p>
        <p><b>Species:</b> {character.species}</p>
        <p><b>Gender:</b> {character.gender}</p>
        <p><b>Lokasi:</b> {character.location?.name}</p>
        <small>Klik untuk detail /character/{character.id} →</small>
      </div>
    </button>
  )
}
