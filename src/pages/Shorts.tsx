import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Share2, ThumbsUp } from 'lucide-react'
import type { Channel, Video } from '../types'
import { useStore } from '../services/store'

export function ShortsPage({ videos, channels }: { videos: Video[]; channels: Channel[] }) {
  const shorts = videos.filter(v => v.short)
  const store = useStore()
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') setActive(a => Math.min(shorts.length - 1, a + 1))
      if (event.key === 'ArrowUp') setActive(a => Math.max(0, a - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [shorts.length])

  if (!shorts.length) return <main className="empty-state"><h1>No Shorts yet</h1></main>
  const video = shorts[active]
  const channel = channels.find(c => c.id === video.channelId)
  return <main className="shorts-page">
    <div className="shorts-stack" style={{ transform: `translateY(-${active * 100}%)` }}>
      {shorts.map(short => <article className="short-shell" key={short.id}><video muted loop playsInline poster={short.thumbnail} src={short.videoUrl} onMouseEnter={e => e.currentTarget.play()} onMouseLeave={e => e.currentTarget.pause()} /><div className="short-overlay"><Link to={`/channel/${short.channelId}`} className="short-channel"><img src={channel?.avatar} alt="" /><b>{short.channelName}</b></Link><p>{short.title}</p></div></article>)}
    </div>
    <div className="short-actions">
      <button className={store.liked.includes(video.id) ? 'active' : ''} onClick={() => store.toggleLike(video.id)}><span><ThumbsUp /></span><small>{store.liked.includes(video.id) ? 'Liked' : 'Like'}</small></button>
      <button onClick={() => { const text = window.prompt('Add a comment'); if (text?.trim()) store.addComment(video.id, text.trim()) }}><span><MessageCircle /></span><small>Comment</small></button>
      <button onClick={async () => { try { if (navigator.share) await navigator.share({ title: video.title, url: window.location.href }); else { await navigator.clipboard.writeText(window.location.href); alert('Link copied') } } catch {} }}><span><Share2 /></span><small>Share</small></button>
    </div>
    {active < shorts.length - 1 && <button className="short-next" onClick={() => setActive(active + 1)}>↓</button>}
  </main>
}
