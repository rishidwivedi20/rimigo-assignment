import content from './data/content.json'
import Hero from './components/Hero'
import CustomiseSection from './components/CustomiseSection'
import MobileCustomise from './components/MobileCustomise'

export default function App() {
  return (
    <main className="flex min-h-screen flex-col bg-page">
      <Hero brand={content.brand} nav={content.nav} hero={content.hero} />
      <CustomiseSection data={content.customise} />
      <MobileCustomise customise={content.customise} mobile={content.mobile} />
    </main>
  )
}
