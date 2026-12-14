import { getTranslations } from 'next-intl/server'
import { Phone } from './preview'

export async function Week() {
  const home = await getTranslations('Home')
  return (
    <section className="soj-weekly" aria-labelledby="week-title">
      <div className="soj-wrap">
        <h2 id="week-title">{home('week.heading')}</h2>
        <div className="soj-stories">
          {['guide', 'ask', 'declare', 'moments'].map((screen) => (
            <article key={screen}>
              <h3>{home(`week.${screen}.title`)}</h3>
              <p>{home(`week.${screen}.body`)}</p>
              <div className="soj-crop">
                <Phone screen={screen} label={home(`week.${screen}.title`)} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
