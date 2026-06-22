import { useParams, Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Icon from '../components/Icon.jsx'
import { getCommodity } from '../data/commodities.js'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = getCommodity(slug)

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header variant="back" />
        <main className="flex-grow flex flex-col items-center justify-center gap-md px-margin text-center">
          <Icon name="search_off" className="text-primary text-[64px]" />
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Commodity not found</h1>
          <Link
            to="/"
            className="px-lg py-sm rounded-xl neo-raised neo-interactive bg-surface text-primary font-label-md text-label-md"
          >
            Back to Portfolio
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="back" />

      <main className="flex-grow w-full px-margin py-xl flex flex-col gap-xl max-w-7xl mx-auto">
        {/* Hero */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-xl items-center">
          <div className="flex flex-col gap-md">
            <div className="inline-flex items-center gap-xs px-sm py-xs bg-primary-container text-on-primary-container rounded-full w-fit neo-raised font-label-sm text-label-sm">
              <Icon name="inventory_2" className="text-[16px]" />
              Commodity Products
            </div>
            <h1 className="font-display-lg text-display-lg text-on-surface">
              {product.name} ({product.code})
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">{product.description}</p>
            <div className="flex gap-md mt-sm">
              <button className="px-gutter py-sm rounded-xl neo-raised neo-interactive bg-surface text-primary font-label-md text-label-md flex items-center gap-xs">
                <Icon name="download" />
                Spec Sheet PDF
              </button>
            </div>
          </div>

          <div className="neo-sunken p-sm rounded-xl aspect-[4/3] w-full flex items-center justify-center bg-surface relative overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover rounded-lg glass-overlay"
            />
          </div>
        </section>

        {/* Bento grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Technical Specifications */}
          <div className="md:col-span-2 neo-raised bg-surface rounded-xl p-gutter flex flex-col gap-md">
            <div className="flex items-center gap-sm pb-sm border-b border-surface-variant">
              <Icon name="science" className="text-primary" />
              <h2 className="font-headline-md text-headline-md text-on-surface">Technical Specifications</h2>
            </div>
            <div className="neo-sunken rounded-lg overflow-x-auto bg-surface">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-variant text-on-surface font-label-md text-label-md">
                    <th className="p-sm font-medium">Parameter</th>
                    <th className="p-sm font-medium">Standard Value</th>
                    <th className="p-sm font-medium">Test Method</th>
                  </tr>
                </thead>
                <tbody className="font-body-sm text-body-sm text-on-surface-variant">
                  {product.specs.map((spec, i) => (
                    <tr
                      key={spec.parameter}
                      className={i < product.specs.length - 1 ? 'border-b border-surface-variant' : ''}
                    >
                      <td className="p-sm text-on-surface">{spec.parameter}</td>
                      <td className="p-sm">{spec.value}</td>
                      <td className="p-sm">{spec.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Applications */}
          <div className="neo-raised bg-surface rounded-xl p-gutter flex flex-col gap-md">
            <div className="flex items-center gap-sm pb-sm border-b border-surface-variant">
              <Icon name="factory" className="text-primary" />
              <h2 className="font-headline-md text-headline-md text-on-surface">Key Applications</h2>
            </div>
            <ul className="flex flex-col gap-sm">
              {product.applications.map((app) => (
                <li
                  key={app.title}
                  className="flex items-start gap-sm p-sm neo-sunken rounded-lg bg-surface"
                >
                  <Icon name={app.icon} className="text-secondary text-[20px]" />
                  <div>
                    <span className="font-label-md text-label-md text-on-surface block">{app.title}</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">{app.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="md:col-span-3 neo-raised bg-surface rounded-xl p-gutter flex flex-col md:flex-row items-center justify-between gap-md border-l-4 border-primary">
            <div>
              <h3 className="font-headline-lg text-headline-lg text-on-surface">
                Ready to secure your supply?
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mt-xs">
                Connect with our trading desk for real-time pricing and logistics for {product.code}.
              </p>
            </div>
            <button className="px-lg py-sm rounded-xl neo-raised neo-interactive bg-surface text-primary font-label-md text-label-md flex items-center gap-sm whitespace-nowrap min-w-[200px] justify-center">
              <Icon name="request_quote" />
              Inquire for Quote
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
