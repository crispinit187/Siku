export const CROWN_SRC = `${import.meta.env.BASE_URL}img/crown-pink.png`

export default function Crown({ size = 48, className = '' }) {
  return (
    <img
      src={CROWN_SRC}
      width={size}
      height={size}
      alt=""
      draggable="false"
      className={`crown-img ${className}`}
    />
  )
}
