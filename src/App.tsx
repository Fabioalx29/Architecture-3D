import { MotionConfig } from 'motion/react'
import { BrowserRouter } from 'react-router'
import { AnimatedRoutes } from '@/components/layout/AnimatedRoutes'
import { Header } from '@/components/layout/Header'
import { ScrollManager } from '@/components/layout/ScrollManager'

export default function App() {
  return (
    // reducedMotion="user": respeita a preferência do sistema por menos movimento
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <Header />
        <AnimatedRoutes />
      </BrowserRouter>
    </MotionConfig>
  )
}
