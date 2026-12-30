import { useState } from 'react'
import { useStore } from '../services/store'

export function ProfilePage() {
  const store = useStore()
  const [name, setName] = useState(store.displayName)
  const [avatar, setAvatar] = useState(store.avatar)
  const save = (event: React.FormEvent) => {
    event.preventDefault()
    store.setDisplayName(name.trim() || 'Nada Viewer')
    store.setAvatar(avatar.trim() || 'https://ui-avatars.com/api/?name=Nada')
  }
  return <main className="page settings-page"><div className="profile-banner"></div><div className="profile-info"><img src={store.avatar} alt="" /><div><h1>{store.displayName}</h1><p>@{store.displayName.toLowerCase().replace(/\s/g, '')}</p><small>Data is stored only in this browser</small></div></div>
    <form className="settings-form" onSubmit={save}><h2>Edit local profile</h2><label>Display name<input value={name} onChange={e => setName(e.target.value)} /></label><label>Avatar image URL<input value={avatar} onChange={e => setAvatar(e.target.value)} /></label><button type="submit">Save changes</button></form>
    <div className="setting-row"><div><h3>Demo account</h3><p>{store.loggedIn ? 'Signed in locally in this browser' : 'Not signed in'}</p></div><button onClick={() => store.loggedIn ? store.logout() : store.login()}>{store.loggedIn ? 'Log out' : 'Log in locally'}</button></div>
  </main>
}

export function SettingsPage() {
  const store = useStore()
  return <main className="page settings-page"><h1>Settings</h1><div className="setting-row"><div><h3>Appearance</h3><p>Choose your preferred theme</p></div><select value={store.theme} onChange={e => store.setTheme(e.target.value as 'light' | 'dark')}><option value="light">Light</option><option value="dark">Dark</option></select></div><div className="setting-row"><div><h3>Language direction</h3><p>Choose English or Persian layout</p></div><select value={store.language} onChange={e => store.setLanguage(e.target.value as 'en' | 'fa')}><option value="en">English (LTR)</option><option value="fa">فارسی (RTL)</option></select></div><div className="setting-row"><div><h3>Compact sidebar</h3><p>Keep labels visible or collapse navigation</p></div><button onClick={() => store.setSidebar(!store.sidebar)}>{store.sidebar ? 'Expanded' : 'Compact'}</button></div><div className="local-note"><b>Local browser data</b><p>Your profile, likes, subscriptions, playlists and history are saved with localStorage and are not synchronized between devices.</p></div></main>
}
