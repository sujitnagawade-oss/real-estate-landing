import { Img, Button } from './ui'

export default function App() {
  return (
    <div className="text-ink">
      <header className="mx-auto flex max-w-6xl items-center justify-between p-5">
        <span className="text-xl font-bold">Osumare</span>
        <a href="#contact" className="rounded-full border border-gray-400 px-5 py-2">Contact us</a>
      </header>

      <main>
        <section className="bg-gradient-to-bl from-blue-100 via-white to-white px-5 py-14 text-center">
          <h1 className="mx-auto mb-4 max-w-3xl text-3xl font-semibold md:text-5xl">
            Elevate <span className="text-brand">Real Estate Success</span> with Osumare's Digital Expertise
          </h1>
          <p className="mb-6 text-gray-600">Add the subtitle from Figma here</p>
          <Button href="#contact">Get started</Button>
          <Img eager name="hero" alt="House with a marketing signboard" className="mx-auto mt-10 max-w-xl" />
        </section>
      </main>
    </div>
  )
}