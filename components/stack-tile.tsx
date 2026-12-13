import { BrandMark, Icon, toolBrands, type IconName } from './icons'
import { panel } from './ui'

export function StackTile({ name, icon }: { name: string; icon: IconName }) {
  const brand = toolBrands[name]
  return (
    <li className={`${panel} flex min-h-14 items-center gap-2.5 px-4 py-3 text-sm font-semibold hover:border-accent hover:bg-tint`}>
      <span className="inline-flex text-accent">{brand ? <BrandMark brand={brand} size={20} /> : <Icon name={icon} size={20} />}</span>{name}
    </li>
  )
}
