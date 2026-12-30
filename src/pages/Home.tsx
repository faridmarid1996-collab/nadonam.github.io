import { useState } from 'react'
import type { Channel, Video } from '../types'
import { CategoryBar } from '../components/CategoryBar'
import { VideoGrid } from '../components/VideoGrid'

export function Home({ videos, channels }: { videos: Video[]; channels: Channel[] }) {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...Array.from(new Set(videos.map(v => v.category)))]
  const filtered = category === 'All' ? videos.filter(v => !v.short) : videos.filter(v => v.category === category && !v.short)
  return <main className="page home-page"><CategoryBar categories={categories} active={category} onChange={setCategory} /><VideoGrid videos={filtered} channels={channels} /></main>
}
