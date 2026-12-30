import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Channel, Video } from '../types'
import { VideoGrid } from '../components/VideoGrid'
import { CategoryBar } from '../components/CategoryBar'

export function SearchPage({ videos, channels }: { videos: Video[]; channels: Channel[] }) {
  const [params] = useSearchParams()
  const query = params.get('q') ?? ''
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('popularity')
  const results = useMemo(() => {
    const terms = query.toLowerCase().trim()
    let found = !terms ? videos : videos.filter(v => `${v.title} ${v.channelName} ${v.description} ${v.keywords.join(' ')}`.toLowerCase().includes(terms))
    if (category !== 'All') found = found.filter(v => v.category === category)
    return [...found].sort((a, b) => sort === 'date' ? +new Date(b.uploadDate) - +new Date(a.uploadDate) : b.views - a.views)
  }, [query, category, sort, videos])
  const categories = ['All', ...Array.from(new Set(videos.map(v => v.category)))]

  return <main className="page search-page">
    <h1>{query ? `Results for "${query}"` : 'Search Nada'}</h1>
    <div className="search-toolbar"><CategoryBar categories={categories} active={category} onChange={setCategory} /><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort results"><option value="popularity">Most popular</option><option value="date">Newest</option></select></div>
    {query && <p className="result-count">{results.length} results</p>}
    <VideoGrid videos={results} channels={channels} />
  </main>
}
