import { LuInfo, LuImage, LuPaintbrush, LuShoppingBag, LuLink } from 'react-icons/lu'
import type { ReactNode } from 'react'
import phone from '../assets/figma/phone.png'

const items: { Icon: React.ComponentType<{ className?: string }>; content: ReactNode }[] = [
  {
    Icon: LuInfo,
    content: <>Adicione foto de perfil, nome, horário de funcionamento e localização.</>,
  },
  {
    Icon: LuImage,
    content: <>Insira sua logomarca e imagens da sua loja.</>,
  },
  {
    Icon: LuPaintbrush,
    content: (
      <>
        Escolha o tema, usando as <strong className="font-bold">cores de sua marca.</strong>
      </>
    ),
  },
  {
    Icon: LuShoppingBag,
    content: (
      <>
        Insira seu <strong className="font-bold">catálogo de produtos</strong> e/ou serviços com fotos de qualidade.
      </>
    ),
  },
  {
    Icon: LuLink,
    content: (
      <>
        Informe links úteis: redes sociais, outros marketplaces, endereço/mapa, senha do wi-fi, pix, documentação necessária etc.
      </>
    ),
  },
]

export default function Infos() {
  return (
    <section className="px-[25px] py-[30px] lg:px-[120px] lg:pt-[50px] lg:pb-[30px]">
      <div className="flex flex-col gap-[25px] lg:gap-[43px] items-center">
        <header className="flex flex-col gap-[10px] text-center w-full">
          <h2 className="font-bold text-[24px] leading-[32px] lg:text-[36px] lg:leading-[40px] text-black">
            Sua loja com a sua cara
          </h2>
          <p className="font-normal text-[20px] leading-[28px] lg:text-[24px] lg:leading-[32px] text-black">
            Personalize seu perfil com suas informações e sua identidade visual
          </p>
        </header>
        <div className="flex flex-col lg:flex-row items-center justify-between gap-[25px] lg:gap-[20px] w-full max-w-[766px]">
          <div className="w-[189px] flex flex-col items-center order-1 lg:order-2">
            <img
              src={phone}
              alt="Preview do perfil personalizado"
              className="w-[167px] h-[367px] object-cover"
            />
          </div>
          <div className="w-full lg:flex-1 flex flex-col gap-[15px] items-start order-2 lg:order-1">
            {items.map(({ Icon, content }, i) => (
              <div key={i} className="flex gap-[15px] items-center w-full">
                <Icon className="size-[50px] shrink-0 text-red-600" />
                <p className="flex-1 font-normal text-[16px] leading-[24px] text-black">
                  {content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
