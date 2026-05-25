import { LuCirclePlay } from 'react-icons/lu'
import videoThumb from '../assets/figma/video-thumb.png'
import CtaButton from './CtaButton'

export default function Detalhes() {
  return (
    <section className="px-[35px] py-[50px] lg:px-[120px]">
      <div className="flex flex-col gap-[25px] lg:gap-[43px] items-center">
        <h2 className="font-bold text-[24px] leading-[32px] lg:text-[36px] lg:leading-[40px] text-black text-center w-full">
          Configure sua loja em menos de 1 minuto!
        </h2>
        <div className="flex flex-col-reverse lg:flex-row gap-[25px] lg:gap-[50px] items-center w-full max-w-[992px]">
          <div className="w-full lg:flex-1 flex flex-col gap-[20px] lg:gap-[32px] items-center">
            <p className="font-normal text-[20px] leading-[28px] lg:text-[24px] lg:leading-[32px] text-black text-center">
              Assista ao vídeo e veja como é fácil conectar todas as informações que o seu cliente quer e precisa.
            </p>
            <CtaButton fullWidth className="lg:w-auto">CRIAR MEU PERFIL AGORA</CtaButton>
          </div>
          <button
            type="button"
            className="w-full lg:flex-1 h-[200px] lg:h-[254px] flex items-center justify-center rounded-[10px] relative overflow-hidden cursor-pointer p-0"
          >
            <img
              src={videoThumb}
              alt=""
              className="absolute inset-0 w-full h-full object-cover rounded-[10px]"
            />
            <LuCirclePlay className="relative size-[70px] lg:size-[90px] text-white opacity-80" />
          </button>
        </div>
      </div>
    </section>
  )
}
