import * as React from 'react'
import { motion } from 'framer-motion'
import ClothingRailHeroDemo from '@/components/demo'
import { Preloader } from '@/components/Preloader'

export default function App() {
  const [ready, setReady] = React.useState(false)

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.985 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <ClothingRailHeroDemo />
      </motion.div>
    </>
  )
}
