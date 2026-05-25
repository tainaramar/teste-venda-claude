import { LuMapPin } from 'react-icons/lu'
import { BiSolidFileFind } from 'react-icons/bi'
import { FaHandshake } from 'react-icons/fa'
import aiBg from '../assets/figma/ai-bg.png'

const items = [
  { Icon: BiSolidFileFind, title: 'Motos mais buscadas' },
  { Icon: FaHandshake, title: 'Preço ideal para venda' },
  { Icon: LuMapPin, title: 'Infos sobre a região' },
]

export default function AITrabalha() {
  return (
    <section className="relative min-h-[448px] lg:min-h-[437px] flex flex-col items-center justify-center overflow-hidden py-[40px] lg:py-0">
      <img
        src={aiBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div
        className="relative flex flex-col gap-[20px] items-center px-[20px] py-[25px] lg:px-[30px] lg:py-[30px] rounded-[10px] w-[864px] max-w-[calc(100%-40px)] lg:max-w-[calc(100%-60px)]"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        }}
      >
        <header className="flex flex-col gap-[10px] text-center w-full text-white">
          <h2 className="font-bold text-[24px] leading-[32px] lg:text-[36px] lg:leading-[40px]">
            Nossa AI trabalha 24h por você!
          </h2>
          <p className="font-normal text-[20px] leading-[28px] lg:text-[24px] lg:leading-[32px]">
            Dados e insights para você vender mais.
          </p>
        </header>
        <div className="flex flex-col lg:flex-row gap-[20px] lg:gap-[25px] items-center justify-center w-full">
          {items.map(({ Icon, title }) => (
            <div
              key={title}
              className="flex flex-row lg:flex-col gap-[15px] items-center justify-center lg:flex-1 w-full lg:w-auto text-left lg:text-center text-white"
            >
              <Icon className="size-[50px] lg:size-[70px] text-red-600 shrink-0" />
              <h3 className="font-bold text-[18px] leading-[28px]">{title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
