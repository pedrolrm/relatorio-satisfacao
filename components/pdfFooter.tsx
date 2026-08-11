// icone + numero de pagina
type Props = {
  pagina: number
  iconeSrc: string
}

export function PdfFooter({ pagina, iconeSrc }: Props) {
  return (
    <div className="pdf-footer">
      <img src={iconeSrc} alt="" className="pdf-footer-icon" />
      <span>{pagina}</span>
    </div>
  )
}