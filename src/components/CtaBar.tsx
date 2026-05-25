import { GiFullMotorcycleHelmet } from 'react-icons/gi'
import { LuChevronRight } from 'react-icons/lu'

export default function CtaBar() {
  return (
    <div
      className="bg-white border-t border-slate-100 py-[15px] lg:py-[10px] flex items-center justify-center"
      style={{
        boxShadow: '0 -10px 15px -5px rgba(0,0,0,0.1), 0 -4px 6px -3px rgba(0,0,0,0.05)',
      }}
    >
      <div className="flex flex-col lg:flex-row gap-[15px] lg:gap-0 items-center justify-between w-full max-w-[1000px] px-[20px] lg:px-0 lg:max-w-[calc(100%-60px)]">
        <div className="flex gap-[10px] items-center">
          <GiFullMotorcycleHelmet className="size-[35px] text-red-600 shrink-0" />
          <p className="font-medium text-[16px] leading-[22px] lg:text-[18px] text-black">
            Adicione quantas motos quiser. Apareça para mais de 1 milhão de motociclistas
          </p>
        </div>
        <button
          type="button"
          className="bg-green-500 hover:bg-green-600 transition-colors flex gap-[10px] items-center justify-center px-[20px] py-[10px] rounded-[10px] font-bold text-[18px] leading-[28px] text-white whitespace-nowrap w-full lg:w-[213px]"
        >
          CRIAR PERFIL
          <LuChevronRight className="size-[24px]" />
        </button>
      </div>
    </div>
  )
}
