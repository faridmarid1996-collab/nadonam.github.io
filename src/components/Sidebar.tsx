import { Clock3, Compass, History, House, ListVideo, PlaySquare, Settings, CircleHelp, ThumbsUp, Users } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useStore } from '../services/store'

const items = [
  { to: '/', label: 'Home', icon: House },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/shorts', label: 'Shorts', icon: PlaySquare },
  { to: '/subscriptions', label: 'Subscriptions', icon: Users },
]
const library = [
  { to: '/history', label: 'History', icon: History },
  { to: '/your-videos', label: 'Your Videos', icon: PlaySquare },
  { to: '/watch-later', label: 'Watch Later', icon: Clock3 },
  { to: '/liked', label: 'Liked Videos', icon: ThumbsUp },
  { to: '/playlists', label: 'Playlists', icon: ListVideo },
]
const utility = [
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/help', label: 'Help', icon: CircleHelp },
]

export function Sidebar({ collapsed }: { collapsed: boolean }) {
  const store = useStore()
  return (
    <aside className={`sidebar ${store.sidebar ? '' : 'compact'} ${collapsed ? 'mobile-hidden' : ''}`}>
      <nav>
        {items.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `side-item ${isActive ? 'active' : ''}`}><Icon size={20} /><span>{label}</span></NavLink>)}
        <hr />
        {library.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} className={({ isActive }) => `side-item ${isActive ? 'active' : ''}`}><Icon size={20} /><span>{label}</span></NavLink>)}
        <hr />
        {utility.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} className={({ isActive }) => `side-item ${isActive ? 'active' : ''}`}><Icon size={20} /><span>{label}</span></NavLink>)}
      </nav>
    </aside>
  )
}
