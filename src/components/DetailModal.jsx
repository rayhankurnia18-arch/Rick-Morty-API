export default function DetailModal({ type, item, loading, onClose }) {
  if (!item && !loading) return null

  function renderCharacter() {
    return (
      <div className="detail-grid">
        <img className="detail-img" src={item.image} alt={item.name} />
        <div className="detail-content">
          <span className="detail-label">Detail Character API</span>
          <h2>{item.name}</h2>

          <div className="detail-tags">
            <span>{item.status}</span>
            <span>{item.species}</span>
            <span>{item.gender}</span>
          </div>

          <div className="detail-table">
            <p><b>ID:</b> {item.id}</p>
            <p><b>Origin:</b> {item.origin?.name}</p>
            <p><b>Location:</b> {item.location?.name}</p>
            <p><b>Jumlah episode:</b> {item.episode?.length}</p>
            <p><b>Created:</b> {new Date(item.created).toLocaleDateString('id-ID')}</p>
          </div>

          <p className="detail-note">
            Card ini diklik lalu memanggil endpoint detail: <code>/character/{item.id}</code>
          </p>
        </div>
      </div>
    )
  }

  function renderLocation() {
    return (
      <div className="detail-content full-detail">
        <span className="detail-label">Detail Location API</span>
        <h2>{item.name}</h2>

        <div className="detail-tags">
          <span>{item.type}</span>
          <span>{item.dimension}</span>
          <span>{item.residents?.length || 0} residents</span>
        </div>

        <div className="detail-table">
          <p><b>ID:</b> {item.id}</p>
          <p><b>Nama lokasi:</b> {item.name}</p>
          <p><b>Tipe:</b> {item.type}</p>
          <p><b>Dimensi:</b> {item.dimension}</p>
          <p><b>Jumlah penghuni:</b> {item.residents?.length || 0}</p>
          <p><b>Created:</b> {new Date(item.created).toLocaleDateString('id-ID')}</p>
        </div>

        <p className="detail-note">
          Card ini diklik lalu memanggil endpoint detail: <code>/location/{item.id}</code>
        </p>
      </div>
    )
  }

  function renderEpisode() {
    return (
      <div className="detail-content full-detail">
        <span className="detail-label">Detail Episode API</span>
        <h2>{item.name}</h2>

        <div className="detail-tags">
          <span>{item.episode}</span>
          <span>{item.air_date}</span>
          <span>{item.characters?.length || 0} karakter</span>
        </div>

        <div className="detail-table">
          <p><b>ID:</b> {item.id}</p>
          <p><b>Nama episode:</b> {item.name}</p>
          <p><b>Kode episode:</b> {item.episode}</p>
          <p><b>Tanggal rilis:</b> {item.air_date}</p>
          <p><b>Jumlah karakter:</b> {item.characters?.length || 0}</p>
          <p><b>Created:</b> {new Date(item.created).toLocaleDateString('id-ID')}</p>
        </div>

        <p className="detail-note">
          Card ini diklik lalu memanggil endpoint detail: <code>/episode/{item.id}</code>
        </p>
      </div>
    )
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section className="modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>

        {loading ? (
          <div className="loading-box modal-loading">
            <div className="spinner"></div>
            <h3>Mengambil detail data...</h3>
            <p>API detail dipanggil setelah card diklik.</p>
          </div>
        ) : (
          <>
            {type === 'character' && renderCharacter()}
            {type === 'location' && renderLocation()}
            {type === 'episode' && renderEpisode()}
          </>
        )}
      </section>
    </div>
  )
}
