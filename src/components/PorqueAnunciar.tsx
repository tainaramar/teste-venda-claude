import { GiFullMotorcycleHelmet } from 'react-icons/gi'
import { LuMapPin, LuMonitorSmartphone, LuHeart } from 'react-icons/lu'
import porqueBg from '../assets/figma/porque-bg.png'

const reasons = [
  {
    Icon: GiFullMotorcycleHelmet,
    title: 'Credibilidade',
    desc: 'Pioneiro, desde 1999 na web. Impactamos +1 milhão de apaixonados por motos todos meses.',
  },
  {
    Icon: LuMapPin,
    title: 'Alcance Nacional',
    desc: 'Visibilidade em todo o Brasil e segmentação por geolocalização.',
  },
  {
    Icon: LuMonitorSmartphone,
    title: 'Tecnologia Avançada',
    desc: 'Cadastro fácil usando só a placa e anúncios integrados ao conteúdo.',
  },
  {
    Icon: LuHeart,
    title: 'Zero Burocracia',
    desc: 'Site pronto em minutos e sem custo de adesão.',
  },
]

export default function PorqueAnunciar() {
  return (
    <section className="relative min-h-[517px] lg:min-h-[506px] flex flex-col items-center justify-center overflow-hidden py-[40px] lg:py-0">
      <img
        src={porqueBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      <div
        className="relative bg-white flex flex-col gap-[20px] items-center px-[20px] py-[25px] lg:px-[30px] lg:py-[30px] rounded-[10px] mx-[20px] lg:mx-[120px] w-[1052px] max-w-[calc(100%-40px)] lg:max-w-[calc(100%-60px)]"
        style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
      >
        <header className="flex flex-col gap-[10px] text-center w-full">
          <h2 className="font-bold text-[24px] leading-[32px] lg:text-[36px] lg:leading-[40px] text-black">
            Por que anunciar suas motos no Motonline?
          </h2>
          <p className="font-normal text-[18px] leading-[26px] lg:text-[24px] lg:leading-[32px] text-black">
            No Motonline, fazemos tudo pela comunidade de apaixonados por motos.
          </p>
        </header>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[20px] lg:gap-[25px] w-full">
          {reasons.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col gap-[10px] lg:gap-[15px] items-center text-center text-black"
            >
              <Icon className="size-[50px] lg:size-[60px] text-red-600" />
              <div>
                <h3 className="font-bold text-[18px] leading-[28px]">{title}</h3>
                <p className="font-normal text-[14px] leading-[20px] lg:text-[16px] lg:leading-[24px]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
