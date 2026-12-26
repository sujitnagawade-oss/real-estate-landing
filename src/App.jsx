import { Img, Button, Section } from './ui'
import { offerings } from './data'

export default function App() {
  return (
    <div className="text-ink">
      <header className="mx-auto flex max-w-6xl items-center justify-between p-5">
        <img src="/images/logo.webp" alt="Osumare" className="h-12 w-auto" />
        <a href="#contact" className="rounded-full border border-gray-400 px-5 py-2">Contact us</a>
      </header>

      <main>
        <section className="bg-gradient-to-bl from-blue-100 via-white to-white px-5 py-14 text-center">
          <h1 className="mx-auto mb-4 max-w-3xl text-3xl font-semibold md:text-5xl">
            Elevate <span className="text-brand">Real Estate Success</span> with Osumare's Digital Expertise
          </h1>
          <p className="mb-6 text-gray-600">Add the subtitle from Figma here</p>
          <Button href="#contact">Get started</Button>
         <Img eager name="hero" width="1400" height="994" alt="House with a We Need Marketing sign" className="mx-auto mt-10 max-w-3xl" />
        </section>
        <Section title="Real Estate Focused Digital Mastery">
  <div className="grid items-center gap-8 md:grid-cols-2">
    <Img name="growth" width="1080" height="760" alt="Man holding up a rising arrow" />
    <div>
      <h3 className="mb-3 text-xl font-semibold">Unlock the Potential of Digital Real Estate Excellence</h3>
      <p className="mb-5 text-gray-600">Add text from Figma</p>
      <Button href="#contact">Get started</Button>
    </div>
  </div>
</Section>

<Section title="Our Service Offerings" soft>
  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {offerings.map((item) => (
      <li key={item.title} className="rounded-lg bg-white p-5 text-center shadow-sm">
        <img src={`/images/service${offerings.indexOf(item) + 1}.webp`} alt="" width="56" height="56" loading="lazy" className="mx-auto mb-3" />
        <h3 className="mb-2 font-semibold">{item.title}</h3>
        <p className="text-sm text-gray-600">{item.text}</p>
      </li>
    ))}
  </ul>
</Section>
      </main>
    </div>
  )
}