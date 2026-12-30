import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bell, Menu, Mic, Moon, Search, Sun, Upload, X } from 'lucide-react'
import { useStore } from '../services/store'
import type { Video } from '../types'

export function Header({ videos }: { videos: Video[] }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState(false)
  const [notifications, setNotifications] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const navigate = useNavigate()
  const store = useStore()
  const inputRef = useRef<HTMLInputElement>(null)

  const matches = query.trim()
    ? videos.filter(v => `${v.title} ${v.channelName} ${v.description} ${v.keywords.join(' ')}`.toLowerCase().includes(query.toLowerCase())).slice(0, 6)
    : []

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const submit = (event?: React.FormEvent) => {
    event?.preventDefault()
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    setSuggestions(false)
  }

  const startVoiceSearch = () => {
    const SpeechRecognition = (window as typeof window & {
      webkitSpeechRecognition?: new () => {
        lang: string
        continuous: boolean
        start: () => void
        onresult: (event: { results: ArrayLike<{ 0: { transcript: string } }> }) => void
        onerror: () => void
      }
    }).webkitSpeechRecognition
    if (!SpeechRecognition) {
      alert('Voice search is not supported by this browser.')
      return
    }
    const recognition = new SpeechRecognition()
    recognition.lang = store.language === 'fa' ? 'fa-IR' : 'en-US'
    recognition.continuous = false
    recognition.onresult = event => {
      const text = event.results[0]?.[0]?.transcript ?? ''
      setQuery(text)
      if (text.trim()) navigate(`/search?q=${encodeURIComponent(text.trim())}`)
    }
    recognition.onerror = () => alert('Voice search could not start. Check microphone permission.')
    recognition.start()
  }

  return (
    <header className="topbar">
      <div className="brand-row">
        <button className="icon-btn menu-btn" aria-label="Toggle sidebar" onClick={() => store.setSidebar(!store.sidebar)}><Menu size={22} /></button>
        <Link className="brand" to="/" aria-label="Nada home">
          <span className="brand-mark"><span /></span><span>Nada</span>
        </Link>
      </div>
      <div className="search-wrap">
        <form className="search" onSubmit={submit}>
          <input ref={inputRef} value={query} onChange={e => { setQuery(e.target.value); setSuggestions(true) }} onFocus={() => setSuggestions(true)} placeholder="Search" aria-label="Search" />
          {query && <button type="button" className="clear-search" onClick={() => setQuery('')}><X size={18} /></button>}
          <button className="search-submit" type="submit" aria-label="Submit search"><Search size={20} /></button>
        </form>
        {suggestions && query && (
          <div className="suggestions">
            {matches.map(video => <button key={video.id} onClick={() => navigate(`/watch/${video.id}`)}><Search size={16} /><span>{video.title}</span></button>)}
            {matches.length === 0 && <div className="suggestion-empty">No suggestions found</div>}
          </div>
        )}
        <button className="icon-btn mic-btn" aria-label="Voice search" onClick={startVoiceSearch}><Mic size={20} /></button>
      </div>
      <div className="header-actions">
        <button className="icon-btn theme-btn" aria-label="Toggle theme" onClick={() => store.setTheme(store.theme === 'dark' ? 'light' : 'dark')}>
          {store.theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <Link className="icon-btn create-btn" to="/your-videos" aria-label="Create"><Upload size={20} /></Link>
        <div className="dropdown-wrap">
          <button className="icon-btn" aria-label="Notifications" onClick={() => setNotifications(!notifications)}><Bell size={20} /><span className="notification-dot">3</span></button>
          {notifications && <div className="dropdown notification-menu"><b>Notifications</b><p>Nova Studio uploaded a new video</p><p>Frame Journal posted a new Short</p><p>Your weekly picks are ready</p></div>}
        </div>
        <div className="dropdown-wrap">
          <button className="header-avatar" aria-label="Profile menu" onClick={() => setUserMenu(!userMenu)}><img src={store.avatar} alt="" /></button>
          {userMenu && <div className="dropdown user-menu"><b>{store.displayName}</b><Link to="/profile" onClick={() => setUserMenu(false)}>Your channel</Link><Link to="/settings" onClick={() => setUserMenu(false)}>Settings</Link><button onClick={() => { store.loggedIn ? store.logout() : store.login(); setUserMenu(false) }}>{store.loggedIn ? 'Log out locally' : 'Log in locally'}</button></div>}
        </div>
      </div>
    </header>
  )
}
