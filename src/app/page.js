'use client'

import Presentation from '../components/Presentation'
import claudeDesktopSlides from '../data/claudeDesktopSlides'

export default function Home() {
  return <Presentation slidesData={claudeDesktopSlides} />
}
