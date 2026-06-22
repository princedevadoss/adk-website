const columns = [
  {
    heading: 'Compliance',
    links: ['Trading Standards', 'Risk Disclosure'],
  },
  {
    heading: 'Legal',
    links: ['Privacy Policy', 'Global Offices'],
  },
  {
    heading: 'Support',
    links: ['Contact Support'],
  },
]

export default function Footer() {
  return (
    <footer className="w-full rounded-t-full bg-surface-container-low shadow-[0_-8px_20px_rgba(11,86,208,0.05)] mt-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md px-margin py-xl w-full max-w-7xl mx-auto">
        <div className="flex flex-col gap-sm">
          <div className="font-headline-md text-headline-md text-primary font-bold">ADK INTERNATIONAL</div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            © 2024 ADK International Private Limited. All rights reserved.
          </p>
          <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            CIN: U46305TN2024PTC169795
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.heading} className="flex flex-col gap-sm">
            <h4 className="font-label-md text-label-md text-on-surface uppercase tracking-wider mb-xs">
              {col.heading}
            </h4>
            {col.links.map((link) => (
              <a
                key={link}
                href="#"
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary-container transition-all"
              >
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>
    </footer>
  )
}
