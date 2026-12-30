import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { useLocalStore } from '../hooks/useLocalStore'

type Store = {
  theme: 'light' | 'dark'
  setTheme: (value: 'light' | 'dark') => void
  language: 'en' | 'fa'
  setLanguage: (value: 'en' | 'fa') => void
  sidebar: boolean
  setSidebar: (value: boolean) => void
  displayName: string
  setDisplayName: (value: string) => void
  avatar: string
  setAvatar: (value: string) => void
  liked: string[]
  toggleLike: (id: string) => void
  disliked: string[]
  toggleDislike: (id: string) => void
  loggedIn: boolean
  login: () => void
  logout: () => void
  subscriptions: string[]
  toggleSubscription: (id: string) => void
  history: string[]
  addHistory: (id: string) => void
  clearHistory: () => void
  watchLater: string[]
  toggleWatchLater: (id: string) => void
  playlists: Record<string, string[]>
  createPlaylist: (name: string) => void
  addToPlaylist: (name: string, id: string) => void
  deletePlaylist: (name: string) => void
  comments: Record<string, { id: string; text: string; date: string }[]>
  addComment: (videoId: string, text: string) => void
}

const StoreContext = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStore<'light' | 'dark'>('nada.theme', 'light')
  const [language, setLanguage] = useLocalStore<'en' | 'fa'>('nada.language', 'en')
  const [sidebar, setSidebar] = useLocalStore('nada.sidebar', true)
  const [displayName, setDisplayName] = useLocalStore('nada.displayName', 'Alex Morgan')
  const [avatar, setAvatar] = useLocalStore('nada.avatar', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&h=160&fit=crop')
  const [liked, setLiked] = useLocalStore<string[]>('nada.liked', [])
  const [disliked, setDisliked] = useLocalStore<string[]>('nada.disliked', [])
  const [loggedIn, setLoggedIn] = useLocalStore('nada.loggedIn', false)
  const [subscriptions, setSubscriptions] = useLocalStore<string[]>('nada.subscriptions', [])
  const [history, setHistory] = useLocalStore<string[]>('nada.history', [])
  const [watchLater, setWatchLater] = useLocalStore<string[]>('nada.watchLater', [])
  const [playlists, setPlaylists] = useLocalStore<Record<string, string[]>>('nada.playlists', {})
  const [comments, setComments] = useLocalStore<Record<string, { id: string; text: string; date: string }[]>>('nada.comments', {})

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.lang = language
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr'
  }, [theme, language])

  const toggle = (values: string[], setValues: (v: string[]) => void, id: string) =>
    setValues(values.includes(id) ? values.filter(v => v !== id) : [...values, id])

  const value: Store = {
    theme, setTheme, language, setLanguage, sidebar, setSidebar, displayName, setDisplayName, avatar, setAvatar,
    liked, toggleLike: id => toggle(liked, setLiked, id),
    disliked, toggleDislike: id => toggle(disliked, setDisliked, id),
    loggedIn, login: () => setLoggedIn(true), logout: () => setLoggedIn(false),
    subscriptions, toggleSubscription: id => toggle(subscriptions, setSubscriptions, id),
    history, addHistory: id => setHistory([id, ...history.filter(v => v !== id)].slice(0, 100)),
    clearHistory: () => setHistory([]),
    watchLater, toggleWatchLater: id => toggle(watchLater, setWatchLater, id),
    playlists,
    createPlaylist: name => setPlaylists(current => ({ ...current, [name]: current[name] ?? [] })),
    addToPlaylist: (name, id) => setPlaylists(current => ({ ...current, [name]: [...new Set([...(current[name] ?? []), id])] })),
    deletePlaylist: name => setPlaylists(current => {
      const next = { ...current }
      delete next[name]
      return next
    }),
    comments,
    addComment: (videoId, text) => setComments(current => ({
      ...current,
      [videoId]: [{ id: crypto.randomUUID(), text, date: 'Just now' }, ...(current[videoId] ?? [])],
    })),
  }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const value = useContext(StoreContext)
  if (!value) throw new Error('useStore must be used inside StoreProvider')
  return value
}
