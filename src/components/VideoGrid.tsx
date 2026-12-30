import type { Channel, Video } from '../types'
import { VideoCard } from './VideoCard'

export function VideoGrid({ videos, channels }: { videos: Video[]; channels: Channel[] }) {
  if (!videos.length) return <div className="empty-state"><h2>No videos here yet</h2><p>Try another category or search.</p></div>
  return <div className="video-grid">{videos.map(video => <VideoCard key={video.id} video={video} channel={channels.find(c => c.id === video.channelId)} />)}</div>
}
