export const Img = ({ name, alt, eager, className = '' }) => (
  <img src={`/images/${name}.svg`} alt={alt} width="480" height="320"
    loading={eager ? 'eager' : 'lazy'} className={`h-auto w-full ${className}`} />
)

export const Button = ({ children, href }) => (
  <a href={href} className="inline-block rounded-full bg-brand px-10 py-2.5 font-medium text-white">
    {children}
  </a>
)