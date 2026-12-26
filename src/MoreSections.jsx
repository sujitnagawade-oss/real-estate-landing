import { Button, Section } from './ui'

const question = 'How does Osumare measure campaign success?'
const answer = "We believe in measurable results. Our data-driven approach means that every campaign's performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand."

export default function MoreSections() {
  return (
    <>
      <section className="bg-gradient-to-r from-blue-100 via-white to-red-50 px-5 py-14 text-center">
        <h2 className="mb-3 text-2xl font-semibold md:text-3xl">Your Peace of Mind</h2>
        <p className="mx-auto mb-6 max-w-2xl text-gray-600">Through our conversion-focused strategies, we ensure that property seekers are not just visitors, but engaged prospects ready to make their next move in the real estate market</p>
        <Button href="#contact">Get started</Button>
      </section>

      <Section title="What Our Pharma Partners Say" subtitle="Driving Transformations, One Brand at a Time">
        <figure className="mx-auto grid max-w-4xl items-center gap-6 rounded-xl p-6 shadow-lg md:grid-cols-2">
          <img src="/images/client.webp" alt="Tabish Khan" loading="lazy" className="mx-auto w-full max-w-sm rounded-lg" />
          <div>
            <blockquote className="mb-4 text-gray-700">Osumare's expertise in pharma marketing is unparalleled. Their strategies helped us navigate complex regulations while driving remarkable growth.</blockquote>
            <figcaption className="font-semibold">Tabish Khan</figcaption>
          </div>
        </figure>
      </Section>

      <Section title="Frequently Asked Questions" subtitle="Pinpoint your audience with precision, ensuring your marketing efforts reach those most likely to engage with your brand.">
        <div className="mx-auto max-w-3xl space-y-3">
          {[1, 2, 3].map((number) => (
            <details key={number} className="rounded-lg border border-gray-200 p-4 open:border-brand">
              <summary className="cursor-pointer font-medium">{question}</summary>
              <p className="mt-3 text-gray-600">{answer}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  )
}