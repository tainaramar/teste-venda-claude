import { useState } from 'react'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import avatar1 from '../assets/figma/avatar-1.png'
import avatar2 from '../assets/figma/avatar-2.png'
import avatar3 from '../assets/figma/avatar-3.png'
import CtaButton from './CtaButton'

const testimonials = [
  {
    quote: 'Trabalho no marketing de uma loja de veículos e consideramos o Motonline um parceiro de vendas!',
    avatar: avatar1,
    name: 'Isabela Cardoso',
    location: 'Itaborai/RJ',
  },
  {
    quote: 'Possuo uma revenda e utilizamos a plataforma no nosso dia-a-dia para subir os lotes de maneira rápida.',
    avatar: avatar2,
    name: 'Ricardo Almeida',
    location: 'Curitiba/PR',
  },
  {
    quote: 'Gostei de ser grátis e foi realmente muito simples cadastrar a moto e receber contatos por whatsapp. Obrigado!',
    avatar: avatar3,
    name: 'Carlos Augusto Chagas',
    location: 'São Paulo/SP',
  },
]

const arrowShadow = '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const prev = () => setActive((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((i) => (i + 1) % testimonials.length)

  return (
    <section className="relative px-[25px] py-[40px] lg:px-[71px] lg:py-[50px]">
      <div className="flex flex-col gap-[25px] lg:gap-[30px] items-center">
        <header className="flex flex-col gap-[10px] text-center w-full">
          <h2 className="font-bold text-[24px] leading-[32px] lg:text-[30px] lg:leading-[36px] text-black">
            Quem já usa, recomenda!
          </h2>
          <p className="font-normal text-[20px] leading-[28px] lg:text-[24px] lg:leading-[32px] text-black">
            A opinião dos nossos usuários é muito importante! Veja o que eles mesmos dizem dos nossos serviços.
          </p>
        </header>

        <div className="relative w-full max-w-[1223px]">
          <div className="hidden lg:flex gap-[50px] items-start justify-center">
            {testimonials.map(({ quote, avatar, name, location }) => (
              <div
                key={name}
                className="flex flex-col gap-[10px] items-center w-[290px] text-center text-black"
              >
                <p className="font-normal text-[14px] leading-[20px]">{quote}</p>
                <img src={avatar} alt={name} className="size-[90px] rounded-full object-cover" />
                <div>
                  <p className="font-bold text-[16px] leading-[24px]">{name}</p>
                  <p className="font-normal text-[14px] leading-[20px]">{location}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex lg:hidden flex-col gap-[10px] items-center text-center text-black w-full max-w-[290px] mx-auto">
            <p className="font-normal text-[14px] leading-[20px]">{testimonials[active].quote}</p>
            <img
              src={testimonials[active].avatar}
              alt={testimonials[active].name}
              className="size-[90px] rounded-full object-cover"
            />
            <div>
              <p className="font-bold text-[16px] leading-[24px]">{testimonials[active].name}</p>
              <p className="font-normal text-[14px] leading-[20px]">{testimonials[active].location}</p>
            </div>
          </div>

          <div className="flex lg:hidden justify-between items-center w-full mt-[20px]">
            <button
              type="button"
              aria-label="Anterior"
              onClick={prev}
              className="bg-white rounded-full size-[55px] flex items-center justify-center"
              style={{ boxShadow: arrowShadow }}
            >
              <LuChevronLeft className="size-[30px]" />
            </button>
            <button
              type="button"
              aria-label="Próximo"
              onClick={next}
              className="bg-white rounded-full size-[55px] flex items-center justify-center"
              style={{ boxShadow: arrowShadow }}
            >
              <LuChevronRight className="size-[30px]" />
            </button>
          </div>

          <button
            type="button"
            aria-label="Anterior"
            onClick={prev}
            className="hidden lg:flex absolute left-0 top-[80px] bg-white rounded-full size-[55px] items-center justify-center"
            style={{ boxShadow: arrowShadow }}
          >
            <LuChevronLeft className="size-[30px]" />
          </button>
          <button
            type="button"
            aria-label="Próximo"
            onClick={next}
            className="hidden lg:flex absolute right-0 top-[80px] bg-white rounded-full size-[55px] items-center justify-center"
            style={{ boxShadow: arrowShadow }}
          >
            <LuChevronRight className="size-[30px]" />
          </button>
        </div>

        <CtaButton fullWidth className="lg:w-auto">INICIE CADASTRO AGORA</CtaButton>
      </div>
    </section>
  )
}
