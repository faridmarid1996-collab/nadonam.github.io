import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Bell, Clock3, ListPlus, Share2, ThumbsDown, ThumbsUp } from 'lucide-react'
import type { Channel, Video } from '../types'
import { useStore } from '../services/store'
import { VideoGrid } from '../components/VideoGrid'

export function Watch({ videos, channels }: { videos: Video[]; channels: Channel[] }) {
  const { id } = useParams()
  const video = videos.find(v => v.id === id)
  const channel = channels.find(c => c.id === video?.channelId)
  const store = useStore()
  const playerRef = useRef<HTMLVideoElement>(null)
  const [theater, setTheater] = useState(false)
  const [comment, setComment] = useState('')
  const [description, setDescription] = useState(true)

  useEffect(() => {
    if (video) store.addHistory(video.id)
  }, [id])

  if (!video) return <div className="page"><div className="empty-state"><h1>Video unavailable</h1><p>This video ID does not exist.</p><Link to="/">Return home</Link></div></div>

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: video.title, url })
      else { await navigator.clipboard.writeText(url); alert('Link copied') }
    } catch {}
  }

  const pip = async () => {
    const player = playerRef.current
    if (!player) return
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture()
      else if (document.pictureInPictureEnabled) await player.requestPictureInPicture()
    } catch { alert('Picture-in-picture is unavailable in this browser.') }
  }

  const submitComment = (event: React.FormEvent) => {
    event.preventDefault()
    if (!comment.trim()) return
    store.addComment(video.id, comment.trim())
    setComment('')
  }

  const comments = store.comments[video.id] ?? [
    { id: '1', text: 'This was beautifully put together. The details really help.', date: '2 days ago' },
    { id: '2', text: 'Adding this to my watch later list!', date: '1 day ago' },
  ]

  return (
    <main className={`watch-page ${theater ? 'theater' : ''}`}>
      <div className="watch-primary">
        <div className="video-stage">
          <video ref={playerRef} controls playsInline preload="metadata" poster={video.thumbnail} src={video.videoUrl} onError={e => { e.currentTarget.onerror = null; e.currentTarget.poster = new URL('thumbnail-fallback.svg', window.location.href.split('#')[0]).href }}>
            Your browser does not support HTML5 video.
          </video>
          <button className="theater-btn" onClick={() => setTheater(!theater)}>{theater ? 'Exit theater' : 'Theater mode'}</button>
          <button className="pip-btn" onClick={pip}>PiP</button>
        </div>
        <h1 className="watch-title">{video.title}</h1>
        <div className="watch-actions-row">
          <Link to={`/channel/${video.channelId}`} className="watch-channel">
            <img src={channel?.avatar} alt="" />
            <span><b>{video.channelName}</b><small>{channel ? `${Math.round(channel.subscribers / 1000)}K subscribers` : ''}</small></span>
          </Link>
          <button className={`subscribe ${store.subscriptions.includes(video.channelId) ? 'subscribed' : ''}`} onClick={() => store.toggleSubscription(video.channelId)}>{store.subscriptions.includes(video.channelId) ? 'Subscribed' : 'Subscribe'}</button>
          <div className="watch-actions">
            <button className={store.liked.includes(video.id) ? 'active' : ''} onClick={() => store.toggleLike(video.id)}><ThumbsUp size={18} /> Like</button>
            <button className={store.disliked.includes(video.id) ? 'active' : ''} aria-label="Dislike" onClick={() => store.toggleDislike(video.id)}><ThumbsDown size={18} /> Dislike</button>
            <button onClick={share}><Share2 size={18} /> Share</button>
            <button onClick={() => store.toggleWatchLater(video.id)}><Clock3 size={18} /> {store.watchLater.includes(video.id) ? 'Saved' : 'Watch later'}</button>
            <button onClick={() => { const name = window.prompt('Add to which playlist?', 'Favorites'); if (name) { store.createPlaylist(name); store.addToPlaylist(name, video.id); } }}><ListPlus size={18} /> Save</button>
          </div>
        </div>
        <button className="description" onClick={() => setDescription(!description)}>
          <b>{video.views.toLocaleString()} views · {new Date(video.uploadDate).toLocaleDateString()}</b>
          {description && <p>{video.description}</p>}
        </button>
        <section className="comments">
          <h2>{comments.length} Comments</h2>
          <form onSubmit={submitComment} className="comment-form">
            <img src={store.avatar} alt="" />
            <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Add a comment..." />
          </form>
          {comments.map((item, index) => <div className="comment" key={item.id}>
            <img src={index === 0 && item.id !== '1' ? store.avatar : 'https://ui-avatars.com/api/?name=Viewer&background=ddd'} alt="" />
            <div><b>{index === 0 && item.id !== '1' ? store.displayName : 'Nada viewer'} <small>{item.date}</small></b><p>{item.text}</p></div>
          </div>)}
        </section>
      </div>
      <aside className="related">
        <h3>Related</h3>
        <VideoGrid videos={videos.filter(v => v.id !== video.id).slice(0, 8)} channels={channels} />
      </aside>
    </main>
  )
}
