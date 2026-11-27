import { useTranslation } from 'react-i18next'
import { AboutApproach } from '@/components/about/AboutApproach'
import { AboutBand } from '@/components/about/AboutBand'
import { AboutIntro } from '@/components/about/AboutIntro'
import { AboutPhilosophy } from '@/components/about/AboutPhilosophy'
import { AboutStudio } from '@/components/about/AboutStudio'
import { AboutValues } from '@/components/about/AboutValues'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function About() {
  const { t } = useTranslation()
  useDocumentTitle(t('nav.about'))

  return (
    <main id="about">
      <AboutIntro />
      <AboutStudio />
      <AboutPhilosophy />
      <AboutValues />
      <AboutBand />
      <AboutApproach />
    </main>
  )
}
