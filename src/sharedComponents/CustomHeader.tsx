interface Props {
  title: string;
  text?: string;
  subtitle?: string;
}

export const CustomHeader = ({ title, text = 'Tu gimnasio digital de confianza', subtitle }: Props) => {
  return (
    <div className="content-center">
      <h1 className="gym-title">{title}</h1>
      <p className="gym-subtitle">{text}</p>
      {subtitle && <p className="gym-description">{subtitle}</p>}
    </div>
  )
}
