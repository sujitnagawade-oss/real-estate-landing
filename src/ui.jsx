export const Img = ({ name, alt, width, height, eager, className = '' }) => (
  <img src={`/images/${name}.webp`} alt={alt} width={width} height={height}
    loading={eager ? 'eager' : 'lazy'} className={`h-auto w-full ${className}`} />
)

export const Button = ({ children, href }) => (
  <a href={href} className="inline-block rounded-full bg-brand px-10 py-2.5 font-medium text-white">
    {children}
  </a>
)

export const Section = ({ title, soft, id, children }) => (
  <section id={id} className={`px-5 py-14 ${soft ? 'bg-soft' : ''}`}>
    <div className="mx-auto max-w-6xl">
      <h2 className="mb-8 text-center text-2xl font-semibold md:text-3xl">{title}</h2>
      {children}
    </div>
  </section>
)