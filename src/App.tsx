import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import type { Channel, Video } from './types'
import { getChannels, getVideos } from './services/data'
import { StoreProvider, useStore } from './services/store'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { Home } from './pages/Home'
import { Watch } from './pages/Watch'
import { SearchPage } from './pages/Search'
import { LibraryPage } from './pages/Library'
import { ChannelPage } from './pages/Channel'
import { ProfilePage, SettingsPage } from './pages/ProfileSettings'
import { ShortsPage } from './pages/Shorts'
import { VideoGrid } from './components/VideoGrid'
import { CategoryBar } from './components/CategoryBar'
import { useParams } from 'react-router-dom'

function AppShell() {
  const [videos, setVideos] = useState<Video[]>([])
  const [channels, setChannels] = useState<Channel[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [category, setCategory] = useState('Trending')
  const store = useStore()
  const location = useLocation()

  useEffect(() => {
    Promise.all([getVideos(), getChannels()]).then(([v, c]) => { setVideos(v); setChannels(c) }).catch(e => setError(e.message)).finally(() => setLoading(false))
  }, [])

  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])

  if (loading) return <div className="loading"><div className="spinner" /><p>Loading Nada…</p></div>
  if (error) return <div className="empty-state"><h1>Something went wrong</h1><p>{error}</p><button onClick={() => window.location.reload()}>Try again</button></div>

  const Explore = () => {
    const categories = ['Trending', 'Music', 'Gaming', 'News', 'Sports', 'Learning']
    const filtered = category === 'Trending' ? [...videos].sort((a, b) => b.views - a.views).filter(v => !v.short) : videos.filter(v => v.category === category || v.keywords.includes(category.toLowerCase())).filter(v => !v.short)
    return <main className="page"><h1 className="page-title">Explore</h1><CategoryBar categories={categories} active={category} onChange={setCategory} /><VideoGrid videos={filtered} channels={channels} /></main>
  }
  const Subscriptions = () => <main className="page"><h1 className="page-title">Subscriptions</h1>{store.subscriptions.length ? <VideoGrid videos={videos.filter(v => store.subscriptions.includes(v.channelId)).filter(v => !v.short)} channels={channels} /> : <div className="empty-state"><h2>No subscriptions yet</h2><p>Visit a channel and subscribe to see updates here.</p></div>}</main>
  const PlaylistPage = () => {
    const { playlistId } = useParams()
    const name = playlistId ? decodeURIComponent(playlistId) : ''
    const ids = store.playlists[name] ?? []
    const pageVideos = ids.map(id => videos.find(video => video.id === id)).filter((video): video is Video => !!video)
    return <main className="page"><div className="page-heading"><h1>{name || 'Playlist'}</h1>{name && <button className="text-button" onClick={() => store.deletePlaylist(name)}>Delete playlist</button>}</div>{pageVideos.length ? <VideoGrid videos={pageVideos} channels={channels} /> : <div className="empty-state"><h2>This playlist is empty</h2><p>Add videos while watching them.</p></div>}</main>
  }
  const HelpPage = () => <main className="page"><h1 className="page-title">Help</h1><div className="local-note"><b>Using Nada</b><p>Use the search bar, open a channel, save videos to playlists, and customize your profile and theme. Everything is stored locally in this browser.</p></div></main>

  return (
    <div className="app">
      <Header videos={videos} />
      <Sidebar collapsed={location.pathname === '/shorts'} />
      <div className={`content ${store.sidebar ? '' : 'compact'}`}>
        <Routes>
          <Route path="/" element={<Home videos={videos} channels={channels} />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/shorts" element={<ShortsPage videos={videos} channels={channels} />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
          <Route path="/history" element={<LibraryPage videos={videos} channels={channels} kind="history" />} />
          <Route path="/your-videos" element={<LibraryPage videos={videos} channels={channels} kind="yourVideos" />} />
          <Route path="/watch-later" element={<LibraryPage videos={videos} channels={channels} kind="watchLater" />} />
          <Route path="/liked" element={<LibraryPage videos={videos} channels={channels} kind="liked" />} />
          <Route path="/liked-videos" element={<LibraryPage videos={videos} channels={channels} kind="liked" />} />
          <Route path="/playlists" element={<LibraryPage videos={videos} channels={channels} kind="playlists" />} />
          <Route path="/playlist/:playlistId" element={<PlaylistPage />} />
          <Route path="/channel/:id" element={<ChannelPage videos={videos} channels={channels} />} />
          <Route path="/watch/:id" element={<Watch videos={videos} channels={channels} />} />
          <Route path="/search" element={<SearchPage videos={videos} channels={channels} />} />
          <Route path="/results" element={<SearchPage videos={videos} channels={channels} />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}

export default function App() {
  return <StoreProvider><AppShell /></StoreProvider>
}
