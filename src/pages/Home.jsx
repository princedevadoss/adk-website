import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import ShipIntro from '../components/ShipIntro.jsx'
import IntroLoader from '../components/IntroLoader.jsx'
import { commodities } from '../data/commodities.js'

export default function Home() {
  const location = useLocation()

  // Scroll to a section when arriving with a hash (e.g. navigated from another page).
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      // Wait a tick so the target section is mounted before scrolling.
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }, [location])

  return (
    <div className="overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      <IntroLoader />
      <Header variant="home" />

      <main>
        {/* Cinematic ship intro: zoom from ADK → hero → right-side ADK + About */}
        <ShipIntro />

        {/* Products */}
        <section id="products" className="px-gutter py-xl max-w-7xl mx-auto scroll-mt-[100px]">
          <Reveal className="flex flex-col md:flex-row justify-between items-baseline mb-lg gap-sm">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Products</h2>
            <a
              className="font-label-md text-label-md text-primary hover:text-primary-container flex items-center gap-xs transition-colors"
              href="#products"
            >
              View Full Directory <Icon name="arrow_forward" className="text-sm" />
            </a>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {commodities.map((item, i) => (
              <Reveal key={item.slug} delay={(i % 3) * 120}>
                <Link
                  to={`/product/${item.slug}`}
                  className="group block bg-surface rounded-xl p-sm neo-raised jiggle-hover h-full"
                >
                  <div className="w-full h-40 rounded-lg overflow-hidden neo-inset mb-sm">
                    <div
                      className="w-full h-full bg-cover bg-center mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-500"
                      style={{ backgroundImage: `url('${item.image}')` }}
                    />
                  </div>
                  <div className="px-sm pb-sm relative">
                    <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">{item.code}</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-md">{item.tagline}</p>
                    <div className="absolute bottom-sm right-sm w-8 h-8 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                      <Icon
                        name="arrow_forward"
                        className="text-primary group-hover:text-on-primary transition-colors duration-300"
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact Us */}
        <section
          id="contact"
          className="px-gutter py-xl bg-surface-container-low mt-xl border-t border-white/50 scroll-mt-[100px]"
        >
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 bg-surface-container-high px-sm py-xs rounded-full w-max border border-outline-variant/30 mb-md">
                <Icon name="call" className="text-primary" filled />
                <span className="font-label-md text-label-md text-primary">Contact Us</span>
              </div>
              <h2 className="font-display-lg text-[36px] md:text-display-lg text-on-surface mb-sm">
                Initiate Trade.
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg">
                Connect with our institutional trading desk for customized commodity solutions and
                execution strategies.
              </p>
              <div className="flex items-start gap-sm mb-md">
                <div className="w-10 h-10 shrink-0 rounded-full bg-surface neo-raised flex items-center justify-center">
                  <Icon name="location_on" className="text-primary" />
                </div>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Jaya Sree Apartment, F2, 129 Jaganthambal Colony, 2nd Street, Royapettah, Chennai,
                  Tamil Nadu, India — 600014
                </span>
              </div>
              <div className="flex items-center gap-sm">
                <div className="w-10 h-10 shrink-0 rounded-full bg-surface neo-raised flex items-center justify-center">
                  <Icon name="mail" className="text-primary" />
                </div>
                <a
                  href="mailto:kamal@saabarilogistics.com"
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
                >
                  kamal@saabarilogistics.com
                </a>
              </div>
            </Reveal>

            <Reveal delay={150} className="bg-surface p-gutter rounded-xl neo-raised">
              <form className="flex flex-col gap-md" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-xs ml-xs">
                    Entity Name
                  </label>
                  <input
                    type="text"
                    placeholder="Corporate or Fund Name"
                    className="w-full bg-surface text-on-surface font-body-md p-sm rounded-lg border-none neo-inset focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-xs ml-xs">
                    Corporate Email
                  </label>
                  <input
                    type="email"
                    placeholder="trader@entity.com"
                    className="w-full bg-surface text-on-surface font-body-md p-sm rounded-lg border-none neo-inset focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-xs ml-xs">
                    Inquiry Details
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Specify commodity interest and projected volume..."
                    className="w-full bg-surface text-on-surface font-body-md p-sm rounded-lg border-none neo-inset focus:ring-2 focus:ring-primary focus:outline-none transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-sm bg-surface text-primary font-label-md text-label-md px-lg py-sm rounded-lg neo-raised jiggle-hover border border-transparent w-full md:w-auto self-end flex items-center justify-center gap-2"
                >
                  Submit Request <Icon name="send" className="text-sm" />
                </button>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
