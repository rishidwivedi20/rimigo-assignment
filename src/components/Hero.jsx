import Navbar from './Navbar'
import HeroHeadline from './HeroHeadline'
import InfoCard from './InfoCard'
import WeatherChart from './WeatherChart'

/**
 * Dark hero band: navbar + headline/info on the left, weather on the right,
 * over a near-black surface with a purple top glow and the faint Indonesia map.
 */
export default function Hero({ brand, nav, hero }) {
  return (
    <section className="relative overflow-hidden bg-ink">
      {/* Purple glow — wide, flat wash hugging the top edge */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px]"
        style={{
          background:
            'radial-gradient(120% 100% at 50% -18%, rgba(112,17,246,0.55) 0%, rgba(84,28,158,0.34) 26%, rgba(13,12,13,0) 56%)',
        }}
      />

      {/* Faint Indonesia map — right half only, doesn't bleed into text area */}
      <img
        src="/assets/indonesia-map.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[5%] top-[100px] w-[48%] opacity-50"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 pb-24 pt-10 sm:px-8 sm:pb-24 sm:pt-14">
        <Navbar brand={brand} actions={nav.actions} />

        <div className="mx-auto mt-16 flex max-w-[1104px] flex-col gap-12 sm:mt-24 lg:flex-row lg:items-end lg:justify-between">
          {/* Left: headline + info cards */}
          <div className="flex flex-col justify-between gap-10 lg:min-h-[352px]">
            <HeroHeadline kicker={hero.kicker} title={hero.title} />
            <div className="flex flex-wrap gap-4">
              {hero.infoCards.map((card) => (
                <InfoCard key={card.id} {...card} />
              ))}
            </div>
          </div>

          {/* Right: weather */}
          <WeatherChart title={hero.weather.title} months={hero.weather.months} />
        </div>
      </div>
    </section>
  )
}
