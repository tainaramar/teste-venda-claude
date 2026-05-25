import { LuSmartphoneNfc, LuPalette, LuGift } from 'react-icons/lu'
import { GoRocket } from 'react-icons/go'
import totem from '../assets/figma/totem.png'
import CtaButton from './CtaButton'

const features = [
  {
    Icon: LuSmartphoneNfc,
    title: 'Tecnologia de Aproximação',
    desc: 'Clientes acessam seu perfil com um toque no celular.',
  },
  {
    Icon: LuPalette,
    title: 'Totalmente Personalizado',
    desc: 'Customizado com a identidade da sua loja.',
  },
  {
    Icon: GoRocket,
    title: 'Prático e Eficiente',
    desc: 'Uma experiência moderna para seus clientes.',
  },
  {
    Icon: LuGift,
    title: 'Receba Grátis',
    desc: 'Cadastre a loja e ganhe totens e cartões NFC.',
  },
]

export default function TotemNFC() {
  return (
    <section className="px-[25px] py-[50px] lg:px-[71px]">
      <div className="flex flex-col gap-[20px] items-center">
        <header className="flex flex-col gap-[10px] text-center w-full">
          <h2 className="font-bold text-[24px] leading-[32px] lg:text-[30px] lg:leading-[36px] text-black">
            Totem para a loja e cartões para os vendedores, com tecnologia NFC
          </h2>
          <p className="font-normal text-[20px] leading-[28px] lg:text-[24px] lg:leading-[32px] text-black">
            Cortesia do Motonline para os parceiros verificados
          </p>
        </header>
        <img
          src={totem}
          alt="Totem e cartões NFC"
          className="w-full max-w-[799px] h-[209px] lg:h-[307px] object-cover rounded-[6px]"
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[20px] lg:gap-[25px] w-full max-w-[1071px] pb-[20px] lg:pb-[30px]">
          {features.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col gap-[10px] lg:gap-[15px] items-center justify-center text-center text-black"
            >
              <Icon className="size-[60px] lg:size-[70px] text-red-600" />
              <div>
                <h3 className="font-bold text-[18px] leading-[28px]">{title}</h3>
                <p className="font-normal text-[14px] leading-[20px] lg:text-[16px] lg:leading-[24px]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <CtaButton fullWidth className="lg:w-auto">FAZER MEU CADASTRO AGORA</CtaButton>
      </div>
    </section>
  )
}
