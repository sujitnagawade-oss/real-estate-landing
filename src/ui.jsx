export const Img = ({ name, alt, width, height, eager, className = '' }) => (
  <img src={`/images/${name}.webp`} alt={alt} width={width} height={height}
    loading={eager ? 'eager' : 'lazy'} className={`h-auto w-full ${className}`} />
)

export const Button = ({ children, href }) => (
  <a href={href} className="inline-block rounded-full bg-brand px-10 py-2.5 font-medium text-white">
    {children}
  </a>
)

export const Section = ({ title, subtitle, soft, id, children }) => (
  <section id={id} className={`px-5 py-14 ${soft ? 'bg-soft' : ''}`}>
    <div className="mx-auto max-w-6xl">
      <h2 className="mb-3 text-center text-2xl font-semibold md:text-3xl">{title}</h2>
      {subtitle && <p className="text-center text-gray-600">{subtitle}</p>}
      <div className="mt-8">{children}</div>
    </div>
  </section>
)

export const Features = ({ items }) => (
  <ul className="grid gap-10 text-center sm:grid-cols-2">
    {items.map((item) => (
      <li key={item.title}>
        <img src={`/images/${item.icon}.webp`} alt="" loading="lazy" className="mx-auto mb-4 size-20 rounded-full bg-soft object-contain p-4" />
        <h3 className="mb-2 font-semibold">{item.title}</h3>
        <p className="mx-auto max-w-md text-gray-600">{item.text}</p>
      </li>
    ))}
  </ul>
)