const menu = ['Home', 'About', 'Services', 'Work', 'Blog', 'Career']
const social = ['X', 'Facebook', 'Instagram', 'YouTube', 'LinkedIn']

export default function Footer() {
  return (
    <footer className="bg-blue-50 px-5 py-10 text-sm">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <img src="/images/logo.webp" alt="Osumare" loading="lazy" className="h-12 w-auto" />
          <p>The best digital marketing agency in Pune with a proven track record of consistently delivering quality service.</p>
          <address className="not-italic">Survey No. 43, Pathare Thube Nagar, Nagar Road, Kharadi, Pune-14, Maharashtra, India.</address>
          <p><a href="mailto:hello@osumare.in">hello@osumare.in</a></p>
          <p><a href="tel:+918459876226">+91 8459 8762 26</a></p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 font-semibold">Menu</h2>
          <ul className="space-y-2">{menu.map((item) => <li key={item}><a href="#">{item}</a></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-3 font-semibold">Social</h2>
          <ul className="flex flex-wrap gap-4">{social.map((item) => <li key={item}><a href="#">{item}</a></li>)}</ul>
        </div>
      </div>
      <p className="mt-8 text-center">© 2023 Osumare. All rights reserved.</p>
    </footer>
  )
}