import { GiFullMotorcycleHelmet } from 'react-icons/gi'
import { LuMapPin } from 'react-icons/lu'
import { TbCashBanknote } from 'react-icons/tb'

const rows = [
  {
    Icon: GiFullMotorcycleHelmet,
    text: 'Adicione quantas motos quiser. Apareça para mais de 1 milhão de motociclistas',
  },
  {
    Icon: TbCashBanknote,
    text: 'Pronto para começar a vender mais? Crie seu perfil grátis agora.',
  },
  {
    Icon: LuMapPin,
    text: 'Mapa da loja, Whatsapp, Link pra OLX e Webmotors e muito mais!',
  },
]

export default function Footer() {
  return (
    <footer className="hidden lg:flex px-[206px] py-[60px] flex-col gap-[20px]">
      {rows.map(({ Icon, text }) => (
        <div key={text} className="flex gap-[10px] items-center">
          <Icon className="size-[35px] text-red-600 shrink-0" />
          <p className="font-normal text-[18px] leading-[22px] text-black">{text}</p>
        </div>
      ))}
    </footer>
  )
}
