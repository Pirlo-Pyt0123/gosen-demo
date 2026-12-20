import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Advisors } from '../components/home/Advisors'
import { ContactBand } from '../components/home/ContactBand'
import { Faq } from '../components/home/Faq'
import { Featured } from '../components/home/Featured'
import { Hero } from '../components/home/Hero'
import { Steps } from '../components/home/Steps'

export default function Home() {
  const [params] = useSearchParams()
  const section = params.get('seccion')

  useEffect(() => {
    if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0 })
  }, [section])

  return (
    <>
      <Hero />
      <Featured />
      <Steps />
      <Advisors />
      <Faq />
      <ContactBand />
    </>
  )
}
