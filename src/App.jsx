import { Img, Button, Section, Features } from './ui'
import { offerings, landscape, inquiries, expertise } from './data'
import MoreSections from './MoreSections'
import Contact from './Contact'
import Footer from './Footer'

export default function App() {
  return (
    <div className="text-ink">
        <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <header className="mx-auto flex max-w-6xl items-center justify-between p-5">
        <img src="/images/logo.webp" alt="Osumare" className="h-12 w-auto" />
        <a href="#contact" className="rounded-full border border-gray-400 px-5 py-2">Contact us</a>
      </header>

      <main id="main" tabIndex="-1">
        <section className="bg-gradient-to-bl from-blue-100 via-white to-white px-5 py-14 text-center">
          <h1 className="mx-auto mb-4 max-w-3xl text-3xl font-semibold md:text-5xl">
            Elevate <span className="text-brand">Real Estate Success</span> with Osumare's Digital Expertise
          </h1>
          <p className="mb-6 text-gray-600">Tailored Solutions for Thriving in the Digital Real Estate Landscape</p>
          <Button href="#contact">Get started</Button>
         <img src="/images/hero.webp" srcSet="/images/hero-small.webp 700w, /images/hero.webp 1400w" sizes="(max-width: 768px) 100vw, 768px" alt="House with a We Need Marketing sign" width="1400" height="994" fetchPriority="high" className="mx-auto mt-10 h-auto w-full max-w-3xl" />
        </section>

        <Section title="Real Estate-Focused Digital Mastery">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <Img name="growth" width="1080" height="760" alt="Man holding up a rising arrow" />
            <div>
              <h3 className="mb-3 text-xl font-semibold">Unlock the Potential of Digital Real Estate Excellence</h3>
              <p className="mb-5 text-gray-600">At Osumare, we understand that the real estate landscape demands a digital presence that aligns with the intricacies of property marketing. Our range of specialized services is meticulously designed to catapult your brand's success in the ever-evolving digital property market.</p>
              <Button href="#contact">Get started</Button>
            </div>
          </div>
        </Section>

        <Section title="Our Service Offerings" subtitle="Strategies that Drive Property Market Excellence" soft>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {offerings.map((item, index) => (
              <li key={item.title} className="rounded-lg bg-white p-5 text-center shadow-sm">
                <img src={`/images/service${index + 1}.webp`} alt="" width="56" height="56" loading="lazy" className="mx-auto mb-3" />
                <h3 className="mb-2 font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <Button href="#contact">Get started</Button>
          </div>
        </Section>

        <Section title="Navigating Real Estate's Digital Landscape" subtitle="Insights for Real Estate Marketing Advantage">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <ul className="space-y-3">
              {landscape.map((item) => (
                <li key={item.title} className="rounded-xl p-5 shadow-md">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.text}</p>
                </li>
              ))}
            </ul>
            <Img name="presenter" width="1000" height="1145" alt="Presenter beside a We Are Expert board" />
          </div>
        </Section>

        <Section title="Driving Property Inquiries to Conversions" subtitle="Streamlined Strategies for Real Estate Success">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <Img name="search" width="980" height="880" alt="House under a magnifying glass" />
            <div>
              <h3 className="mb-3 text-xl font-semibold">Optimized Path to Property Purchase</h3>
              <p className="mb-5 text-gray-600">In the dynamic realm of real estate, the journey from a property inquiry to a successful conversion demands a well-crafted approach. At Osumare, we specialize in guiding potential buyers through this journey seamlessly, maximizing inquiries-turned-conversions with expert strategies.</p>
              <Button href="#contact">Get started</Button>
            </div>
          </div>
        </Section>

        <Section title="Driving Property Inquiries to Conversions">
          <Features items={inquiries} />
        </Section>

        <Section title="Our Expertise in Action">
          <Features items={expertise} />
        </Section>

        <MoreSections />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}