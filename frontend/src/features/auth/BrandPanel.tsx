import { brand, features, stats } from './loginConfig'

export default function BrandPanel() {
  return (
    <section className="panel">
      <div className="brand">
        <div className="logo-mark" />
        <div className="brand-text">
          <h1>{brand.name}</h1>
          <p>{brand.subtitle}</p>
        </div>
      </div>

      <p className="tagline">{brand.tagline}</p>

      <ul className="feature-list">
        {features.map((item) => (
          <li className="feature-item" key={item}>
            {item}
          </li>
        ))}
      </ul>

      <div className="status-strip">
        {stats.map((stat) => (
          <span className="pill" key={stat.label}>
            {stat.label}: {stat.value}
          </span>
        ))}
      </div>
    </section>
  )
}
