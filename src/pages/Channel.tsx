import { useParams, Link } from 'react-router-dom'
import type { Channel, Video } from '../types'
import { VideoGrid } from '../components/VideoGrid'
import { useStore } from '../services/store'

export function ChannelPage({ videos, channels }: { videos: Video[]; channels: Channel[] }) {
  const { id } = useParams()
  const channel = channels.find(c => c.id === id)
  const store = useStore()
  if (!channel) return <div className="empty-state"><h1>Channel unavailable</h1><Link to="/">Go home</Link></div>
  return <main className="page channel-page"><img className="channel-banner" src={channel.banner} alt="" /><div className="channel-head"><img src={channel.avatar} alt="" /><div><h1>{channel.name}</h1><p>{channel.subscribers.toLocaleString()} subscribers · {videos.filter(v => v.channelId === channel.id).length} videos</p><small>{channel.description}</small></div><button className={`subscribe ${store.subscriptions.includes(channel.id) ? 'subscribed' : ''}`} onClick={() => store.toggleSubscription(channel.id)}>{store.subscriptions.includes(channel.id) ? 'Subscribed' : 'Subscribe'}</button></div><h2>Videos</h2><VideoGrid videos={videos.filter(v => v.channelId === channel.id)} channels={channels} /></main>
}
