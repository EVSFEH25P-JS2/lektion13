import { useState, useEffect } from 'react'
import { create } from 'zustand'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from 'react-router'

const useStore = create((set, get) => ({
  favorites: [],
  searchQuery: '',
  searchResults: [],
  loading: false,
  error: null,

  addFavorite: (show) =>
    set((state) => {
      state.favorites.push(show)
      return { favorites: state.favorites }
    }),

  removeFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.filter((f) => f.id != id),
    })),

  setQuery: (q) => set({ searchQuery: q }),
  setResults: (r) => set({ searchResults: r }),
  setLoading: (l) => set({ loading: l }),
  setError: (e) => set({ error: e }),
}))

function Nav() {
  const favorites = useStore((s) => s.favorites)

  return (
    <nav style={{ padding: 12, background: '#222', color: 'white' }}>
      <a href="/" style={{ color: 'white', marginRight: 16 }}>
        Search
      </a>
      <a href="/favorites" style={{ color: 'white' }}>
        Favorites ({favorites.length})
      </a>
    </nav>
  )
}

function ShowCard({ show }) {
  const store = useStore()

  const [isFav, setIsFav] = useState(
    store.favorites.find((f) => f.id === show.id) !== undefined
  )

  useEffect(() => {
    setIsFav(store.favorites.find((f) => f.id === show.id) !== undefined)
  }, [store.favorites])

  const toggle = () => {
    if (isFav) {
      store.removeFavorite(show.id)
    } else {
      store.addFavorite(show)
    }
    setIsFav(!isFav)
  }

  return (
    <div
      style={{
        border: '1px solid #ccc',
        padding: 12,
        margin: 8,
        display: 'flex',
        gap: 12,
      }}
    >
      {show.image && <img src={show.image.medium} width={80} />}
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: 0 }}>{show.name}</h3>
        <p style={{ margin: '4px 0' }}>
          Rating: {show.rating?.average ?? 'N/A'}
        </p>
        <div
          onClick={toggle}
          style={{
            cursor: 'pointer',
            color: isFav ? 'crimson' : 'gray',
            userSelect: 'none',
            marginBottom: 6,
          }}
        >
          {isFav ? '♥ Favorited' : '♡ Add to favorites'}
        </div>
        <a href={'/show/' + show.id}>Details →</a>
      </div>
    </div>
  )
}

function SearchPage() {
  const {
    searchQuery,
    searchResults,
    loading,
    error,
    setQuery,
    setResults,
    setLoading,
    setError,
  } = useStore()

  useEffect(() => {
    if (searchQuery == '') {
      setResults([])
      return
    }
    setLoading(true)
    fetch('https://api.tvmaze.com/search/shows?q=' + searchQuery)
      .then((r) => r.json())
      .then((data) => {
        setResults(data.map((d) => d.show))
        setLoading(false)
      })
      .catch((e) => console.log(e))
  }, [searchQuery])

  return (
    <div style={{ padding: 20 }}>
      <input
        type="text"
        placeholder="Search shows..."
        value={searchQuery}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: 8, width: 320, fontSize: 16 }}
      />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      <div>
        {searchResults.map((show, i) => (
          <ShowCard show={show} key={i} />
        ))}
      </div>
    </div>
  )
}

function FavoritesPage() {
  const { favorites, removeFavorite } = useStore()

  const [count, setCount] = useState(0)
  useEffect(() => {
    setCount(favorites.length)
  }, [favorites])

  console.log('FavoritesPage render', favorites)

  return (
    <div style={{ padding: 20 }}>
      <h2>Favorites ({count})</h2>
      {favorites.length === 0 && <p>No favorites yet</p>}
      {favorites.map((show, i) => (
        <div
          key={i}
          style={{
            border: '1px solid #ccc',
            padding: 12,
            margin: 8,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <h3 style={{ margin: 0 }}>{show.name}</h3>
            <p style={{ margin: '4px 0' }}>
              Rating: {show.rating?.average ?? 'N/A'}
            </p>
          </div>
          <div onClick={() => removeFavorite(show.id)} style={{ cursor: 'pointer', color: 'crimson' }}>
            Remove
          </div>
        </div>
      ))}
    </div>
  )
}

function ShowDetailPage() {
  const id = window.location.pathname.split('/').pop()

  const [show, setShow] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://api.tvmaze.com/shows/' + id)
      .then((r) => r.json())
      .then((data) => {
        setShow(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>
  if (!show) return <p style={{ padding: 20 }}>Not found</p>

  return (
    <div style={{ padding: 20 }}>
      <h1>{show.name}</h1>
      {show.image && <img src={show.image.original} width={300} />}
      <div dangerouslySetInnerHTML={{ __html: show.summary }} />
      <p>
        <strong>Genres:</strong> {show.genres?.join(', ')}
      </p>
      <p>
        <strong>Premiered:</strong> {show.premiered}
      </p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/show/:id" element={<ShowDetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}
