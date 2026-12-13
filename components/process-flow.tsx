import { process, type ProcessStage } from '@/lib/content'
import { BrandMark, Icon } from './icons'
import { ProcessTrack } from './process-track'
import { overline } from './ui'

const MCP = 'Model Context Protocol (MCP)'

function ProcessNode({ stage, branch = false }: { stage: ProcessStage; branch?: boolean }) {
  return (
    // min-height comes from ProcessTrack, which gives every card the height of the tallest one.
    <div className={`flex min-h-[var(--process-node-height,0px)] min-w-0 flex-col border border-line bg-panel shadow-illustration ${branch ? 'justify-start' : 'justify-center lg:landscape:justify-start'}`}>
      <div data-process-content className={`flex min-w-0 gap-1.5 px-2.5 py-2 sm:gap-2 sm:px-3 lg:landscape:flex-col lg:landscape:items-start ${branch ? 'flex-col' : 'flex-wrap items-center justify-between'}`}>
        <div className="min-w-0 flex-1">
          <p className="mb-1 font-mono text-sm leading-snug text-accent [overflow-wrap:anywhere]">{stage.id}</p>
          <h4 className="text-base leading-snug font-bold [overflow-wrap:anywhere]">{stage.label}</h4>
          <p className="mt-0.5 text-sm leading-5 text-sub">{stage.description}</p>
        </div>
        <div className="flex flex-wrap gap-1.5 text-accent">
          {stage.brands.map(brand => (
            <span key={brand} title={brand === 'modelcontextprotocol' ? MCP : undefined} className="grid size-7 place-items-center border border-line bg-page">
              <BrandMark brand={brand} size={18} />
              {brand === 'modelcontextprotocol' && <span className="sr-only">{MCP}</span>}
            </span>
          ))}
          {stage.icon && <span className="grid size-7 place-items-center border border-line bg-page"><Icon name={stage.icon} size={18} /></span>}
        </div>
      </div>
    </div>
  )
}

/** Vertical connector between stages (portrait / small screens). */
function ProcessTrace({ kind }: { kind: 'split' | 'join' | 'straight' }) {
  return (
    <div aria-hidden="true" className="relative h-7 text-accent lg:landscape:hidden">
      {kind === 'straight' ? <span className="absolute inset-y-0 left-1/2 w-px bg-current" /> : <>
        <span className="absolute inset-x-1/4 top-1/2 h-px bg-current" />
        <span className={`absolute left-1/2 w-px bg-current ${kind === 'split' ? 'top-0 bottom-1/2' : 'top-1/2 bottom-0'}`} />
        {['left-1/4', 'left-3/4'].map(position => <span key={position} className={`absolute ${position} w-px bg-current ${kind === 'split' ? 'top-1/2 bottom-0' : 'top-0 bottom-1/2'}`} />)}
        <span className="absolute top-1/2 left-1/2 size-1.5 -translate-1/2 rounded-full bg-current" />
      </>}
      {(kind === 'split' ? ['left-1/4', 'left-3/4'] : ['left-1/2']).map(position => <span key={position} className={`absolute bottom-0.5 ${position} size-2 -translate-x-1/2 rotate-45 border-r border-b border-current`} />)}
    </div>
  )
}

/** Horizontal connector between stages (large landscape screens). */
function LandscapeTrace({ kind }: { kind: 'split' | 'join' | 'straight' }) {
  const path = kind === 'split' ? 'M0 50H14M14 25V75M14 25H28M14 75H28' : kind === 'join' ? 'M0 25H14M0 75H14M14 25V75M14 50H28' : 'M0 50H28'
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 hidden w-7 text-accent lg:landscape:block ${kind === 'split' ? 'right-full' : 'left-full'}`}>
      <svg className="size-full" viewBox="0 0 28 100" preserveAspectRatio="none" fill="none" stroke="currentColor">
        <path d={path} vectorEffect="non-scaling-stroke" />
      </svg>
      {kind !== 'straight' && <span className="absolute top-1/2 left-1/2 size-1.5 -translate-1/2 rounded-full bg-current" />}
      {(kind === 'split' ? ['top-1/4', 'top-3/4'] : ['top-1/2']).map(position => <span key={position} className={`absolute right-0.5 ${position} size-2 -translate-y-1/2 -rotate-45 border-r border-b border-current`} />)}
    </div>
  )
}

/** Spec → parallel interface/architecture tracks → build → verify → ship. Stacks vertically; becomes one row on large landscape screens. */
export function ProcessFlow() {
  return (
    <section className="mx-auto mt-8 max-w-[34rem] lg:landscape:max-w-none" aria-labelledby="process-title">
      <h3 id="process-title" className={`${overline} mb-3 text-accent`}>{process.label}</h3>
      <div className="rounded-xl border border-line bg-tint bg-[radial-gradient(circle,var(--line)_1px,transparent_1px)] bg-size-[16px_16px] p-3 sm:p-6">
        <p className={`${overline} mb-5 border-b border-line pb-3 text-accent`}>{process.title}</p>
        <ProcessTrack className="lg:landscape:grid lg:landscape:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.15fr)] lg:landscape:items-center lg:landscape:gap-7">
          <li>
            <div className="mx-auto max-w-sm"><ProcessNode stage={process.spec} /></div>
            <ProcessTrace kind="split" />
          </li>
          <li className="relative">
            <LandscapeTrace kind="split" />
            <ul role="list" aria-label="Parallel design tracks" className="grid grid-cols-2 lg:landscape:grid-cols-1 lg:landscape:grid-rows-2 lg:landscape:gap-3">
              {process.designs.map(stage => <li key={stage.id} className="min-w-0 px-1 sm:px-2 lg:landscape:px-0"><ProcessNode stage={stage} branch /></li>)}
            </ul>
            <ProcessTrace kind="join" />
            <LandscapeTrace kind="join" />
          </li>
          {process.delivery.map((stage, index) => (
            <li key={stage.id} className="relative">
              <div className="mx-auto max-w-sm"><ProcessNode stage={stage} /></div>
              {index < process.delivery.length - 1 && <><ProcessTrace kind="straight" /><LandscapeTrace kind="straight" /></>}
            </li>
          ))}
        </ProcessTrack>
      </div>
    </section>
  )
}
