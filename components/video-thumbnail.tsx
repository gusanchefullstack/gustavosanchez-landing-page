'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { ProjectVideo } from '@/lib/content'

/** Project demo: a thumbnail until it is clicked, so the video file is only downloaded by people who watch it. */
export function VideoThumbnail({ name, video, sizes }: { name: string; video: ProjectVideo; sizes: string }) {
  const [playing, setPlaying] = useState(false)
  if (playing) {
    return (
      <video ref={el => el?.focus()} className="aspect-video w-full bg-page" src={video.src} poster={video.poster} aria-label={`${name} demo video`} controls autoPlay playsInline>
        <track kind="captions" src={video.captions} srcLang="en" label="English" />
      </video>
    )
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`Play the ${name} demo video, ${video.length}`} className="group relative block aspect-video w-full cursor-pointer">
      <Image src={video.poster} alt="" fill sizes={sizes} className="object-cover" />
      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-accent text-page shadow-xl transition-transform group-hover:scale-105 motion-reduce:transition-none">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7Z" /></svg>
        </span>
      </span>
      <span aria-hidden="true" className="absolute right-2 bottom-2 rounded-md border border-line bg-page px-2 py-0.5 text-xs font-semibold text-ink">{video.length}</span>
    </button>
  )
}
