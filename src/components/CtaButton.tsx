import { LuChevronRight } from 'react-icons/lu'

type Props = {
  children: React.ReactNode
  className?: string
  fullWidth?: boolean
}

export default function CtaButton({ children, className = '', fullWidth = false }: Props) {
  return (
    <button
      type="button"
      className={`bg-green-500 hover:bg-green-600 transition-colors flex gap-[10px] items-center justify-center px-[20px] py-[10px] rounded-[10px] font-bold text-[16px] lg:text-[18px] leading-[28px] text-white whitespace-nowrap ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {children}
      <LuChevronRight className="size-[24px] shrink-0" />
    </button>
  )
}
