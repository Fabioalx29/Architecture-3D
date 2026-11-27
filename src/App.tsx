
import { MotionConfig } from 'motion/react'
import { BrowserRouter } from 'react-router'
import { AnimatedRoutes } from '@/components/layout/AnimatedRoutes'
import { Header } from '@/components/layout/Header'
import { ScrollManager } from '@/components/layout/ScrollManager'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename="/Architecture-3D">
        <ScrollManager />
        <Header />
        <AnimatedRoutes />
      </BrowserRouter>
    </MotionConfig>
  )
}

