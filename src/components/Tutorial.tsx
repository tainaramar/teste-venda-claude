import { LuMapPin, LuNewspaper, LuSmartphone } from 'react-icons/lu'
import classificados from '../assets/figma/classificados.png'
import CtaButton from './CtaButton'

const features = [
  {
    Icon: LuMapPin,
    title: 'Segmentação por geolocalização',
    desc: 'Nossa tecnologia permite impactar usuários da sua região, reconhecidos por geolocalização.',
  },
  {
    Icon: LuNewspaper,
    title: 'Seu anúncio integrado aos conteúdos',
    desc: 'Sua moto aparece em conteúdos relacionados no site.',
  },
  {
    Icon: LuSmartphone,
    title: 'Sua moto em todos os dispositivos',
    desc: 'Exibição otimizada em desktop, tablet e celular.',
  },
]

export default function Tutorial() {
  return (
    <section className="px-[30px] py-[50px] lg:px-[120px]">
      <div className="flex flex-col gap-[25px] lg:gap-[43px] items-center">
        <header className="flex flex-col gap-[10px] text-center w-full">
          <h2 className="font-bold text-[24px] leading-[32px] lg:text-[36px] lg:leading-[40px] text-black">
            Muito mais visibilidade para os seus anúncios
          </h2>
          <p className="font-normal text-[20px] leading-[28px] lg:text-[24px] lg:leading-[32px] text-black">
            Anúncios ilimitados para + 1 milhão de visitantes/mês
          </p>
        </header>
        <div className="flex flex-col lg:flex-row gap-[25px] lg:gap-[50px] items-center w-full max-w-[992px]">
          <div className="w-full lg:flex-1 h-auto lg:h-[286px] flex items-center justify-center">
            <img
              src={classificados}
              alt="Motonline Classificados"
              className="w-full h-full object-cover rounded-[6px]"
            />
          </div>
          <div className="w-full lg:flex-1 flex flex-col gap-[20px] lg:gap-[25px] items-start justify-center">
            {features.map(({ Icon, title, desc }) => (
              <div key={title} className="flex gap-[15px] items-center w-full">
                <Icon className="size-[60px] shrink-0 text-red-600" />
                <div className="flex-1 flex flex-col text-black">
                  <h3 className="font-bold text-[18px] leading-[28px]">{title}</h3>
                  <p className="font-normal text-[16px] leading-[24px]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <CtaButton fullWidth className="lg:w-auto">CADASTRAR E ANUNCIAR AGORA</CtaButton>
      </div>
    </section>
  )
}
