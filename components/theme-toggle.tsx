'use client'

import { useSyncExternalStore } from 'react'
import { Icon } from './icons'
import { iconButton } from './ui'
import { THEME_STORAGE_KEY as STORAGE_KEY } from '@/lib/theme'

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}
const getTheme = () => document.documentElement.dataset.theme === 'light'
const getServerTheme = () => false

export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, getTheme, getServerTheme)
  function toggle() {
    const next = light ? 'dark' : 'light'
    try { sessionStorage.setItem(STORAGE_KEY, next) } catch { /* storage not available */ }
    const url = new URL(location.href)
    if (url.searchParams.has('theme')) {
      url.searchParams.set('theme', next)
      history.replaceState(history.state, '', url)
    }
    document.documentElement.dataset.theme = next
  }
  return (
    <button type="button" aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} className={iconButton} onClick={toggle}>
      <Icon name={light ? 'moon' : 'sun'} />
    </button>
  )
}
