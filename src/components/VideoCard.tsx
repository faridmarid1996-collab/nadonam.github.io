import { MoreVertical } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Channel, Video } from '../types'
import { useStore } from '../services/store'

function compactViews(value: number) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(value >= 10000000 ? 0 : 1)}M`
  if (value >= 1000) return `${Math.round(value / 1000)}K`
  return String(value)
}

export function VideoCard({ video, channel }: { video: Video; channel?: Channel }) {
  const [menu, setMenu] = useState(false)
  const store = useStore()
  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/watch/${video.id}`
    try { await navigator.clipboard.writeText(url); setMenu(false) } catch { setMenu(false); alert('Could not copy the link.') }
  }
  return (
    <article className="video-card">
      <Link to={`/watch/${video.id}`} className="thumbnail-wrap">
        <img loading="lazy" src={video.thumbnail} alt="" onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = new URL('thumbnail-fallback.svg', window.location.href.split('#')[0]).href }} />
        <span className="duration">{video.duration}</span>
      </Link>
      <div className="video-meta">
        <Link to={`/channel/${video.channelId}`} className="avatar-link">
          <img loading="lazy" src={channel?.avatar ?? `https://ui-avatars.com/api/?name=${encodeURIComponent(video.channelName)}&background=ececec`} alt="" />
        </Link>
        <div className="video-text">
          <Link to={`/watch/${video.id}`} className="video-title">{video.title}</Link>
          <Link to={`/channel/${video.channelId}`} className="channel-name">{video.channelName}</Link>
          <div className="video-stats">{compactViews(video.views)} views · {new Date(video.uploadDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</div>
        </div>
        <div className="card-menu-wrap">
          <button className="card-menu" aria-label="More options" onClick={() => setMenu(!menu)}><MoreVertical size={18} /></button>
          {menu && <div className="card-menu-popover"><button onClick={() => { store.toggleWatchLater(video.id); setMenu(false) }}>{store.watchLater.includes(video.id) ? 'Remove from Watch Later' : 'Save to Watch Later'}</button><button onClick={copyLink}>Copy link</button></div>}
        </div>
      </div>
    </article>
  )
}
