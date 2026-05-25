import heroBg from '../assets/figma/hero.png'
import CtaButton from './CtaButton'

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center px-[20px] py-[40px] min-h-[506px] lg:px-[90px] lg:py-[90px] lg:min-h-[438px] overflow-hidden">
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div className="absolute inset-0 bg-black/50 pointer-events-none" />
      <div className="relative flex flex-col gap-[10px] items-center w-full max-w-[900px] text-center">
        <h1 className="font-black text-[32px] leading-[36px] lg:text-[48px] lg:leading-[48px] text-white">
          Crie GRÁTIS o site da sua revenda na maior plataforma de motos do Brasil
        </h1>
        <p className="font-semibold text-[16px] leading-[22px] lg:text-[20px] lg:leading-[28px] text-white">
          Centralize todas as informações da sua loja em um lugar feito para isso.
        </p>
        <p className="font-semibold text-[16px] leading-[22px] lg:text-[20px] lg:leading-[28px] text-white">
          Adicione também suas motos inserindo apenas a placa e deixe a nossa Inteligência Artificial te ajudar a vender 24h por dia.
        </p>
        <CtaButton className="mt-[10px]">CRIAR MEU PERFIL GRÁTIS AGORA</CtaButton>
      </div>
    </section>
  )
}
