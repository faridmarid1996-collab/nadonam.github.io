import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Channel, Video } from '../types'
import { VideoGrid } from '../components/VideoGrid'
import { useStore } from '../services/store'

type Props = { videos: Video[]; channels: Channel[] }

export function LibraryPage({ videos, channels, kind }: Props & { kind: 'history' | 'watchLater' | 'liked' | 'playlists' | 'yourVideos' }) {
  const store = useStore()
  const [playlistName, setPlaylistName] = useState('')
  let pageVideos: Video[] = []
  let title = ''
  if (kind === 'history') { pageVideos = store.history.map(id => videos.find(v => v.id === id)).filter((v): v is Video => !!v); title = 'History' }
  if (kind === 'watchLater') { pageVideos = videos.filter(v => store.watchLater.includes(v.id)); title = 'Watch Later' }
  if (kind === 'liked') { pageVideos = videos.filter(v => store.liked.includes(v.id)); title = 'Liked Videos' }
  if (kind === 'yourVideos') { pageVideos = videos.filter(v => v.channelId === 'nova').slice(0, 8); title = 'Your Videos' }
  if (kind === 'playlists') title = 'Playlists'

  const create = (event: React.FormEvent) => {
    event.preventDefault()
    const name = playlistName.trim()
    if (name) { store.createPlaylist(name); setPlaylistName('') }
  }

  return <main className="page">
    <div className="page-heading"><h1>{title}</h1>{kind === 'history' && store.history.length > 0 && <button className="text-button" onClick={store.clearHistory}>Clear history</button>}</div>
    {kind === 'playlists' ? <>
      <form className="playlist-form" onSubmit={create}><input value={playlistName} onChange={e => setPlaylistName(e.target.value)} placeholder="New playlist name" /><button>Create playlist</button></form>
      <div className="playlist-grid">{Object.entries(store.playlists).map(([name, ids]) => <Link key={name} to={`/playlist/${encodeURIComponent(name)}`} className="playlist-card"><div className="playlist-cover">{ids.length}<span>videos</span></div><h3>{name}</h3></Link>)}</div>
      {Object.keys(store.playlists).length === 0 && <div className="empty-state"><h2>No playlists yet</h2><p>Create a playlist to organize videos.</p></div>}
    </> : <VideoGrid videos={pageVideos} channels={channels} />}
  </main>
}
