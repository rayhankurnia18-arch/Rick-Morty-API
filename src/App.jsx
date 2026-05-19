import { useEffect, useMemo, useState } from 'react'
import CharacterCard from './components/CharacterCard'
import DetailModal from './components/DetailModal'
import EpisodeCard from './components/EpisodeCard'
import ErrorMessage from './components/ErrorMessage'
import LoadingSpinner from './components/LoadingSpinner'
import LocationCard from './components/LocationCard'
import PostForm from './components/PostForm'
import {
  getCharacterDetail,
  getCharacters,
  getEpisodeDetail,
  getEpisodes,
  getLocationDetail,
  getLocations,
} from './services/api'

export default function App() {
  const [activeMenu, setActiveMenu] = useState('character')
  const [characters, setCharacters] = useState([])
  const [locations, setLocations] = useState([])
  const [episodes, setEpisodes] = useState([])

  const [info, setInfo] = useState({ pages: 1, count: 0 })
  const [page, setPage] = useState(1)

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [species, setSpecies] = useState('')
  const [gender, setGender] = useState('')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [selectedItem, setSelectedItem] = useState(null)
  const [selectedType, setSelectedType] = useState('')
  const [detailLoading, setDetailLoading] = useState(false)

  useEffect(() => {
    fetchApiData()
  }, [activeMenu, page])

  useEffect(() => {
    const delay = setTimeout(() => {
      setPage(1)
      fetchApiData(1)
    }, 450)

    return () => clearTimeout(delay)
  }, [search, status, species, gender])

  async function fetchApiData(customPage = page) {
    setLoading(true)
    setError(null)

    try {
      // IF ELSE API UNTUK LIST DATA:
      // character -> /character
      // location  -> /location
      // episode   -> /episode
      if (activeMenu === 'character') {
        const params = {
          page: customPage,
          name: search || undefined,
          status: status || undefined,
          species: species || undefined,
          gender: gender || undefined,
        }

        const data = await getCharacters(params)
        setCharacters(data.results)
        setInfo(data.info)
      } else if (activeMenu === 'location') {
        const params = {
          page: customPage,
          name: search || undefined,
        }

        const data = await getLocations(params)
        setLocations(data.results)
        setInfo(data.info)
      } else if (activeMenu === 'episode') {
        const params = {
          page: customPage,
          name: search || undefined,
        }

        const data = await getEpisodes(params)
        setEpisodes(data.results)
        setInfo(data.info)
      }
    } catch (err) {
      setCharacters([])
      setLocations([])
      setEpisodes([])
      setInfo({ pages: 1, count: 0 })
      setError('Data tidak ditemukan atau API gagal dipanggil. Coba ubah pencarian/filter.')
    } finally {
      setLoading(false)
    }
  }

  async function handleOpenDetail(item) {
    setDetailLoading(true)
    setSelectedType(activeMenu)
    setSelectedItem(item)

    try {
      let detail = null

      // IF ELSE API UNTUK CARD CLICK:
      // Semua card bisa diklik.
      // Endpoint detail berubah sesuai menu aktif.
      if (activeMenu === 'character') {
        detail = await getCharacterDetail(item.id)
      } else if (activeMenu === 'location') {
        detail = await getLocationDetail(item.id)
      } else if (activeMenu === 'episode') {
        detail = await getEpisodeDetail(item.id)
      }

      setSelectedItem(detail)
    } catch (err) {
      alert('Gagal mengambil detail data.')
      setSelectedItem(null)
      setSelectedType('')
    } finally {
      setDetailLoading(false)
    }
  }

  function resetFilter() {
    setSearch('')
    setStatus('')
    setSpecies('')
    setGender('')
    setPage(1)
  }

  function changeMenu(menu) {
    setActiveMenu(menu)
    setPage(1)
    setSearch('')
    setStatus('')
    setSpecies('')
    setGender('')
  }

  const title = useMemo(() => {
    if (activeMenu === 'character') return 'Daftar Karakter'
    if (activeMenu === 'location') return 'Daftar Lokasi'
    return 'Daftar Episode'
  }, [activeMenu])

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">🌀</div>
          <div>
            <h2>Rick & Morty</h2>
            <p>API Dashboard</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button className={activeMenu === 'character' ? 'active' : ''} onClick={() => changeMenu('character')}>
            👥 Karakter
          </button>
          <button className={activeMenu === 'location' ? 'active' : ''} onClick={() => changeMenu('location')}>
            🌍 Lokasi
          </button>
          <button className={activeMenu === 'episode' ? 'active' : ''} onClick={() => changeMenu('episode')}>
            🎬 Episode
          </button>
          <button onClick={() => document.getElementById('post-api')?.scrollIntoView({ behavior: 'smooth' })}>
            ➕ POST API
          </button>
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="menu-btn">☰</button>
          <div className="top-user">
            <span>Wubba Lubba Dub Dub!</span>
            <span className="avatar">👨‍🔬</span>
          </div>
        </header>

        <section className="content">
          <div className="hero">
            <div>
              <span className="pill">ReactJS Integrasi API</span>
              <h1>Dashboard Rick & Morty API</h1>
            </div>
          </div>

          <section className="stats-grid">
            <div className="stat-card">
              <span className="stat-icon green">👥</span>
              <div>
                <h3>{activeMenu === 'character' ? characters.length : '-'}</h3>
                <p>Karakter halaman ini</p>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon blue">📄</span>
              <div>
                <h3>{info.pages}</h3>
                <p>Total halaman API</p>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon purple">📦</span>
              <div>
                <h3>{info.count}</h3>
                <p>Total data</p>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon yellow">🔗</span>
              <div>
                <h3>{activeMenu}</h3>
                <p>Endpoint aktif</p>
              </div>
            </div>
          </section>

          <section className="panel">
            <div className="tabs">
              <button className={activeMenu === 'character' ? 'active' : ''} onClick={() => changeMenu('character')}>
                👥 Karakter
              </button>
              <button className={activeMenu === 'location' ? 'active' : ''} onClick={() => changeMenu('location')}>
                🌍 Lokasi
              </button>
              <button className={activeMenu === 'episode' ? 'active' : ''} onClick={() => changeMenu('episode')}>
                🎬 Episode
              </button>
            </div>

            <div className="panel-header">
              <div>
                <h2>{title}</h2>
                <p>
                  Semua card pada menu ini bisa diklik. Detail API dipilih pakai if else sesuai endpoint aktif.
                </p>
              </div>
              <button className="btn ghost" onClick={() => fetchApiData()}>Refresh</button>
            </div>

            <div className="filters">
              <div className="field search-field">
                <label>Search</label>
                <input
                  type="text"
                  placeholder={
                    activeMenu === 'character'
                      ? 'Cari nama karakter...'
                      : activeMenu === 'location'
                        ? 'Cari nama lokasi...'
                        : 'Cari nama episode...'
                  }
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              {activeMenu === 'character' && (
                <>
                  <div className="field">
                    <label>Status</label>
                    <select value={status} onChange={(event) => setStatus(event.target.value)}>
                      <option value="">Semua</option>
                      <option value="alive">Alive</option>
                      <option value="dead">Dead</option>
                      <option value="unknown">Unknown</option>
                    </select>
                  </div>

                  <div className="field">
                    <label>Species</label>
                    <select value={species} onChange={(event) => setSpecies(event.target.value)}>
                      <option value="">Semua species</option>
                      <option value="Human">Human</option>
                      <option value="Alien">Alien</option>
                      <option value="Robot">Robot</option>
                      <option value="Humanoid">Humanoid</option>
                    </select>
                  </div>

                  <div className="field">
                    <label>Gender</label>
                    <select value={gender} onChange={(event) => setGender(event.target.value)}>
                      <option value="">Semua gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="genderless">Genderless</option>
                      <option value="unknown">Unknown</option>
                    </select>
                  </div>
                </>
              )}

              <button className="btn primary" onClick={resetFilter}>Reset Filter</button>
            </div>

            <div className="result-bar">
              <strong>
                Menampilkan endpoint /{activeMenu}, halaman {page} dari {info.pages}
              </strong>
              <div className="pagination">
                <button disabled={page === 1} onClick={() => setPage((old) => old - 1)}>‹</button>
                <span>{page}</span>
                <button disabled={page === info.pages} onClick={() => setPage((old) => old + 1)}>›</button>
              </div>
            </div>

            {loading ? (
              <LoadingSpinner text={`Memuat data /${activeMenu}...`} />
            ) : error ? (
              <ErrorMessage message={error} onRetry={() => fetchApiData()} />
            ) : (
              <>
                {activeMenu === 'character' && (
                  <div className="card-grid">
                    {characters.map((character) => (
                      <CharacterCard
                        key={character.id}
                        character={character}
                        onClick={handleOpenDetail}
                      />
                    ))}
                  </div>
                )}

                {activeMenu === 'location' && (
                  <div className="card-grid location-grid">
                    {locations.map((location) => (
                      <LocationCard
                        key={location.id}
                        location={location}
                        onClick={handleOpenDetail}
                      />
                    ))}
                  </div>
                )}

                {activeMenu === 'episode' && (
                  <div className="card-grid location-grid">
                    {episodes.map((episode) => (
                      <EpisodeCard
                        key={episode.id}
                        episode={episode}
                        onClick={handleOpenDetail}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </section>

          <PostForm />
        </section>
      </main>

      <DetailModal
        type={selectedType}
        item={selectedItem}
        loading={detailLoading}
        onClose={() => {
          setSelectedItem(null)
          setSelectedType('')
        }}
      />
    </div>
  )
}
