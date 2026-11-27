import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { heroImage, heroInsetImage, studio } from '@/data/site'
import { cn } from '@/lib/cn'
import { easeCinematic, fadeUp } from '@/lib/motion'
import { ArrowButton } from '@/components/ui/ArrowButton'
import { Container } from '@/components/ui/Container'
import { LineMask } from '@/components/ui/LineMask'
import { ScrollIndicator } from './ScrollIndicator'

// Deslocamento horizontal de cada linha do título (composição escalonada)
const lineClasses = ['', 'pl-[7vw] italic text-ash-300 lg:pl-[11vw]', 'pl-[2vw] lg:pl-[4vw]']

export function Hero() {
  const { t } = useTranslation()
  const titleLines = t('hero.titleLines', { returnObjects: true }) as unknown as string[]
  const details = [
    { label: t('about.facts.founded'), value: studio.founded },
    { label: t('common.year'), value: studio.year },
  ]
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Único efeito de rolagem do Hero: parallax suave na fotografia principal
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '6%'])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate min-h-svh overflow-hidden bg-ink-950"
    >
      {/* ───────── Fotografia principal: sangra à direita no desktop ───────── */}
      <motion.div
        className="absolute inset-0 overflow-hidden lg:left-auto lg:w-[68%]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.1, ease: easeCinematic }}
      >
        <motion.div
          className="absolute inset-x-0 -top-[8%] h-[116%]"
          style={reduceMotion ? undefined : { y: imageY }}
        >
          <motion.img
            src={heroImage.src}
            srcSet={heroImage.srcSet}
            sizes="(min-width: 1024px) 68vw, 100vw"
            alt={t('hero.imageAlt')}
            className="size-full object-cover object-center"
            fetchPriority="high"
            decoding="async"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: 2.2, ease: easeCinematic }}
          />
        </motion.div>

        {/* Sombreamento: garante leitura do texto e funde a foto ao fundo */}
        <div aria-hidden="true" className="absolute inset-0 bg-ink-950/45 lg:bg-ink-950/10" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ink-950 via-ink-950/0 to-ink-950/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-linear-to-r from-ink-950 via-ink-950/10 to-ink-950/0 lg:block"
        />
      </motion.div>

      {/* ───────── Foto secundária (detalhe), apenas desktop ───────── */}
      <motion.figure
        className="group absolute right-[20%] bottom-[24%] z-10 hidden w-[14vw] max-w-64 lg:block"
        initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
        animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
        transition={{ duration: 1.4, delay: 1.2, ease: easeCinematic }}
      >
        <div className="overflow-hidden border border-bone-50/15 transition-colors duration-700 group-hover:border-bone-50/40">
          <img
            src={heroInsetImage.src}
            srcSet={heroInsetImage.srcSet}
            sizes="14vw"
            alt={t('hero.insetAlt')}
            loading="eager"
            decoding="async"
            className="aspect-4/5 size-full object-cover transition-transform duration-[1400ms] ease-cinematic group-hover:scale-[1.06]"
          />
        </div>
        <figcaption className="mt-3 flex justify-between font-detail text-[0.625rem] uppercase tracking-[0.2em] text-ash-400">
          <span>{t('common.figure', { n: '02' })}</span>
          <span>{heroInsetImage.credit.author}</span>
        </figcaption>
      </motion.figure>

      {/* ───────── Conteúdo ───────── */}
      <Container className="relative z-10">
        <div className="flex min-h-svh flex-col pt-28 pb-8 lg:pt-36 lg:pb-12">
          <motion.p className="eyebrow" {...fadeUp(0.4)}>
            {t('hero.eyebrow')}
          </motion.p>

          <h1
            aria-label={titleLines.join(' ')}
            className="mt-8 font-display text-display tracking-tightest text-bone-50 lg:mt-12"
          >
            {titleLines.map((line, index) => (
              <LineMask
                key={index}
                delay={0.55 + index * 0.14}
                className={cn(lineClasses[index])}
              >
                {line}
              </LineMask>
            ))}
          </h1>

          <div className="mt-auto flex flex-col gap-12 pt-20 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-sm">
              <motion.p className="text-lead text-ash-300" {...fadeUp(1.1)}>
                {t('hero.description')}
              </motion.p>
              <motion.div className="mt-9" {...fadeUp(1.25)}>
                <ArrowButton href="#projects">{t('hero.cta')}</ArrowButton>
              </motion.div>
            </div>

            <div className="flex items-end justify-between gap-12 lg:justify-end lg:gap-16">
              <motion.dl
                className="grid min-w-52 gap-3 font-detail text-[0.6875rem] uppercase tracking-[0.18em]"
                {...fadeUp(1.4)}
              >
                {details.map((detail) => (
                  <div key={detail.label} className="flex justify-between gap-8">
                    <dt className="text-ash-500">{detail.label}</dt>
                    <dd className="text-bone-100">{detail.value}</dd>
                  </div>
                ))}
              </motion.dl>

              <ScrollIndicator href="#projects" />
            </div>
          </div>
        </div>
      </Container>

      {/* Crédito da fotografia principal */}
      <a
        href={heroImage.credit.url}
        target="_blank"
        rel="noreferrer"
        className="absolute top-1/2 right-4 z-10 hidden -translate-y-1/2 font-detail text-[0.625rem] uppercase tracking-[0.2em] text-ash-500 transition-colors duration-500 [writing-mode:vertical-rl] hover:text-bone-50 xl:block"
      >
        {t('common.photoCredit', { author: heroImage.credit.author, source: heroImage.credit.source })}
      </a>
    </section>
  )
}
