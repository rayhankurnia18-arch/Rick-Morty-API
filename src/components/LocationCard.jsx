export default function LocationCard({ location, onClick }) {
  return (
    <button className="location-card clickable-card" onClick={() => onClick(location)}>
      <div className="location-icon">🌎</div>
      <div>
        <h3>{location.name}</h3>
        <p><b>Tipe:</b> {location.type}</p>
        <p><b>Dimensi:</b> {location.dimension}</p>
        <p><b>Jumlah penghuni:</b> {location.residents.length}</p>
        <small>Klik untuk detail /location/{location.id} →</small>
      </div>
    </button>
  )
}
