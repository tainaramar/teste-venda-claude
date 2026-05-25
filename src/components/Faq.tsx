import { useState } from 'react'
import { LuChevronDown } from 'react-icons/lu'
import CtaButton from './CtaButton'

const faqs = [
  {
    q: 'Como posso gerenciar meu anúncio, inserir fotos e alterar dados?',
    a: 'Faça o seu login para entrar na sua área de administrador. Nesta área, você verá um menu com a opção “Minhas Motos”. Clique nesta opção e verá todas as suas motos anunciadas. Entre na opção visualizar e depois editar. A partir deste momento, você poderá alterar ou incluir informações.',
  },
  {
    q: 'Quantas motos posso anunciar?',
    a: 'Seu número é ilimitado, pode usar a plataforma de acordo com a sua necessidade. Revendas e lojas possuem o hábito de subir dezenas de motos em uma semana, inclusive todas ficam agregadas na página do anunciante.',
  },
  {
    q: 'Como acompanhar os contatos recebidos?',
    a: 'Você pode acompanhar por e-mail ou disponibilizar seu número de telefone ou whatsapp para receber contatos diretos.',
  },
  {
    q: 'Como apagar um anúncio?',
    a: 'Tão simples como editá-lo ou fazer alterações. Lá no seu painel de controle, você terá a opção de excluir o anúncio facilmente, a qualquer momento.',
  },
  {
    q: 'Como alterar meus dados de cadastro?',
    a: 'Os dados podem ser alterados na página de perfil do anunciante, dentro da plataforma. Pode ser feito a qualquer momento, em caso de necessidade.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="bg-slate-50 px-[20px] py-[40px] lg:px-[30px] lg:py-[50px]">
      <div className="flex flex-col gap-[20px] items-center">
        <header className="flex flex-col gap-[10px] text-center w-full">
          <h2 className="font-bold text-[24px] leading-[32px] lg:text-[30px] lg:leading-[36px] text-black">
            Perguntas Frequentes
          </h2>
          <p className="font-normal text-[20px] leading-[28px] lg:text-[24px] lg:leading-[32px] text-black">
            Veja as principais dúvidas de nossos clientes
          </p>
        </header>

        <div className="flex flex-col gap-[15px] lg:gap-[20px] w-full max-w-[900px] lg:px-[10px] py-[20px] lg:py-[30px]">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i
            return (
              <div
                key={q}
                className="bg-white border border-slate-200 rounded-[10px] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-[10px] px-[20px] py-[15px] lg:px-[25px] bg-white"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-[16px] leading-[22px] lg:text-[20px] lg:leading-[28px] text-slate-900 text-left">
                    {q}
                  </span>
                  <LuChevronDown
                    className={`size-[24px] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-[20px] py-[10px] lg:px-[25px]">
                    <p className="font-normal text-[14px] leading-[20px] lg:text-[16px] lg:leading-[24px] text-slate-800">
                      {a}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <CtaButton fullWidth className="lg:w-auto">PRONTO! FAÇA SEU CADASTRO AGORA</CtaButton>
      </div>
    </section>
  )
}
