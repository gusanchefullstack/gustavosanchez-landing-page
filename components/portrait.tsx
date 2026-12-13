'use client'

import Image from 'next/image'
import { useState } from 'react'
import portrait from '@/public/gustavo-sanchez.webp'

export function Portrait() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="grid size-[72px] shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-tint text-accent">
      {failed
        ? <span aria-hidden="true" className="text-lg font-bold">GS</span>
        : <Image src={portrait} alt="Portrait of Gustavo Sanchez" width={72} height={72} priority className="size-full object-cover" onError={() => setFailed(true)} />}
    </div>
  )
}
