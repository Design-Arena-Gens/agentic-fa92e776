"use client";

import Image from "next/image";
import { cardData } from "@/lib/card-data";

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

export default function Page() {
  return (
    <main className="app-shell">
      <section className="glass hero-card">
        <header>
          <h1>{cardData.title}</h1>
          <span>{cardData.subtitle}</span>
          <div className="hero-meta">
            <span className="pill">Type: {cardData.type}</span>
            <span className="pill">Rarity: {cardData.rarity}</span>
            <span className="pill">Global Release: {cardData.releaseGlobal}</span>
            <a
              href={cardData.referenceUrl}
              target="_blank"
              rel="noreferrer"
              className="pill"
            >
              View on Dokkan.wiki ↗
            </a>
          </div>
        </header>

        <p>{cardData.overview.tagline}</p>

        <div className="grid cols-2">
          <div className="stat-card">
            <h4>Highlights</h4>
            <ul>
              {cardData.overview.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="section-title">Forms Gallery</h3>
            <div className="media-strip">
              {cardData.overview.gallery.map((url) => (
                <Image
                  key={url}
                  src={url}
                  alt="Goku (Kaioken) form"
                  width={110}
                  height={110}
                  priority
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="glass">
        <h2 className="section-title">Awakening & Timeline</h2>
        <div className="grid cols-2">
          {cardData.awakenings.map((stage) => (
            <article className="awaken-stage" key={stage.id}>
              <header>
                <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                  <Image
                    src={stage.image}
                    alt={stage.name}
                    width={90}
                    height={90}
                  />
                  <div>
                    <strong>{stage.name}</strong>
                    <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.25rem" }}>
                      <span className="pill">{stage.rarity}</span>
                      <span className="pill">{stage.type}</span>
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div>{stage.release}</div>
                  <a href={stage.href} target="_blank" rel="noreferrer">
                    Card Detail ↗
                  </a>
                </div>
              </header>

              {stage.awaken && (
                <>
                  <div className="awaken-items">
                    {stage.awaken.items.map((item) => (
                      <a
                        key={item.name}
                        className="awaken-item"
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={48}
                          height={48}
                        />
                        <span>× {item.quantity}</span>
                      </a>
                    ))}
                  </div>
                  <span className="pill">Zeni Cost: {stage.awaken.zeni}</span>
                </>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="glass">
        <h2 className="section-title">Growth & Stats</h2>
        <div className="grid cols-2">
          <div>
            <h3>Hidden Potential Spread</h3>
            <table className="table">
              <thead>
                <tr>
                  <th>Hidden Potential</th>
                  <th>HP</th>
                  <th>ATK</th>
                  <th>DEF</th>
                </tr>
              </thead>
              <tbody>
                {cardData.hiddenPotential.map((row) => (
                  <tr key={row.percentage}>
                    <td>{row.percentage}</td>
                    <td>{formatNumber(row.hp)}</td>
                    <td>{formatNumber(row.atk)}</td>
                    <td>{formatNumber(row.def)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h3>Ki Multiplier Scaling</h3>
            <div className="stat-grid">
              {cardData.kiScaling.map((entry) => (
                <div className="stat-card" key={entry.ki}>
                  <h4>{entry.ki}</h4>
                  <strong>{entry.multiplier}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="glass">
        <h2 className="section-title">Passive Skill</h2>
        <div className="grid cols-2">
          {cardData.passive.summary.map((block) => (
            <div className="stat-card" key={block.title}>
              <h4>{block.title}</h4>
              <ul>
                {block.bullets.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="glass">
        <h2 className="section-title">Skills & Animations</h2>
        <div className="grid">
          {cardData.skills.map((skill) => (
            <article className="link-card" key={skill.type}>
              <h4>{skill.name}</h4>
              {skill.condition && <span>{skill.condition}</span>}
              <span>{skill.effect}</span>
              {skill.extra && (
                <ul>
                  {skill.extra.map((extra) => (
                    <li key={extra}>{extra}</li>
                  ))}
                </ul>
              )}
              {skill.animations && (
                <div className="chip-grid">
                  {skill.animations.map((anim) => (
                    <a
                      key={anim.href}
                      className="chip"
                      href={anim.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {anim.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="glass">
        <h2 className="section-title">Categories</h2>
        <div className="icon-grid">
          {cardData.categories.map((category) => (
            <a
              key={category.name}
              href={category.href}
              target="_blank"
              rel="noreferrer"
              title={category.name}
            >
              <Image
                src={category.image}
                alt={category.name}
                width={64}
                height={64}
              />
            </a>
          ))}
        </div>
      </section>

      <p className="footer-note">
        Data compiled directly from{" "}
        <a href={cardData.referenceUrl} target="_blank" rel="noreferrer">
          dokkan.wiki/cards/{cardData.id}
        </a>
        . All assets &copy; their respective owners.
      </p>
    </main>
  );
}

