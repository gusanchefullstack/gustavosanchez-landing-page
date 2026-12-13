'use client'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef } from 'react'
import { nav, site } from '@/lib/content'
import { Icon } from './icons'
import { ThemeToggle } from './theme-toggle'
import { iconButton, wrap } from './ui'

const isCurrent = (path: string, href: string) => (href === '/' ? path === '/' : path.startsWith(href))

export function Header() {
  const path = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const close = () => dialog.current?.close()
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page print:hidden">
      <div className={`${wrap} flex min-h-[72px] items-center justify-between gap-3`}>
        <NextLink href="/" className="inline-flex min-h-11 items-center gap-3 rounded-sm font-bold tracking-tight">
          <span className="grid size-9 place-items-center rounded-lg border border-line bg-tint text-sm font-bold text-accent">GS</span>
          <span>{site.name}</span>
        </NextLink>
        <div className="flex items-center gap-2 lg:gap-5">
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {nav.map(([label, href]) => {
              const here = isCurrent(path, href)
              return (
                <NextLink key={href} href={href} aria-current={here ? 'page' : undefined} className={`inline-flex min-h-11 items-center rounded-md px-2.5 text-sm font-semibold hover:text-accent lg:px-3 ${here ? 'bg-tint text-accent' : 'text-sub'}`}>
                  {label}
                </NextLink>
              )
            })}
          </nav>
          <ThemeToggle />
          <button type="button" className={`${iconButton} lg:hidden`} aria-label="Open navigation" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            <Icon name="menu" />
          </button>
        </div>
      </div>
      <dialog ref={dialog} aria-labelledby="menu-title" className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-page p-6 text-ink backdrop:bg-page sm:m-auto sm:h-auto sm:max-h-[calc(100dvh-3rem)] sm:max-w-md sm:rounded-xl sm:border sm:border-line sm:p-8 sm:shadow-2xl sm:backdrop:bg-page/75">
        <div className="mb-12 flex items-center justify-between sm:mb-6">
          <p id="menu-title" className="font-bold">{site.name}</p>
          <button type="button" className={iconButton} aria-label="Close navigation" onClick={close}><Icon name="close" /></button>
        </div>
        <nav aria-label="Site navigation" className="flex flex-col">
          {nav.map(([label, href]) => (
            <NextLink key={href} href={href} onClick={close} aria-current={isCurrent(path, href) ? 'page' : undefined} className="flex min-h-16 items-center justify-between border-b border-line text-2xl font-bold aria-[current=page]:text-accent sm:min-h-14">
              {label}<Icon name="arrow" />
            </NextLink>
          ))}
        </nav>
      </dialog>
    </header>
  )
}
