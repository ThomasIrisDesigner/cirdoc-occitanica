import logoMark from '@/assets/home/logo-mark.svg'
import logoMarkLight from '@/assets/home/logo-mark-light.svg'
import logoWord from '@/assets/home/logo-word.svg'
import logoWordLight from '@/assets/home/logo-word-light.svg'

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className={compact ? 'logo logo-compact' : 'logo'}>
      <img src={light ? logoMarkLight : logoMark} alt="" className="logo-mark" />
      <img src={light ? logoWordLight : logoWord} alt="Occitanica" className="logo-word" />
    </span>
  )
}
