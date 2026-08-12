"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  // Raw pointer position
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Precise dot — snappy spring
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 40, mass: 0.3 })
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 40, mass: 0.3 })

  // Ring — medium lag
  const ringX = useSpring(mouseX, { stiffness: 350, damping: 28, mass: 0.6 })
  const ringY = useSpring(mouseY, { stiffness: 350, damping: 28, mass: 0.6 })

  // Trailing glow ball — heavy, floaty lag
  const ballX = useSpring(mouseX, { stiffness: 90, damping: 18, mass: 1.1 })
  const ballY = useSpring(mouseY, { stiffness: 90, damping: 18, mass: 1.1 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setIsVisible(true)
    }

    const handleMouseEnter = () => setIsVisible(true)
    const handleMouseLeave = () => setIsVisible(false)
    const handleDown = () => setIsPressed(true)
    const handleUp = () => setIsPressed(false)

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest("a, button, [data-cursor-hover]")) setIsHovering(true)
    }

    const handleHoverEnd = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest("a, button, [data-cursor-hover]")) setIsHovering(false)
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mousedown", handleDown)
    window.addEventListener("mouseup", handleUp)
    document.addEventListener("mouseenter", handleMouseEnter)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseover", handleHoverStart)
    document.addEventListener("mouseout", handleHoverEnd)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mousedown", handleDown)
      window.removeEventListener("mouseup", handleUp)
      document.removeEventListener("mouseenter", handleMouseEnter)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseover", handleHoverStart)
      document.removeEventListener("mouseout", handleHoverEnd)
    }
  }, [mouseX, mouseY])

  return (
    <>
      {/* Trailing animated glow ball */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2"
        style={{ x: ballX, y: ballY }}
        animate={{
          opacity: isVisible ? (isHovering ? 0.9 : 0.55) : 0,
          scale: isPressed ? 0.7 : isHovering ? 1.6 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <motion.div
          className="w-16 h-16 rounded-full blur-xl"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, var(--foreground), transparent 70%)",
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Hover ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-white rounded-full pointer-events-none z-[10000] mix-blend-difference -translate-x-1/2 -translate-y-1/2"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isPressed ? 0.6 : isHovering ? 1.5 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      />

      {/* Precise dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[10000] mix-blend-difference -translate-x-1/2 -translate-y-1/2"
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: isHovering ? 0 : isPressed ? 1.8 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </>
  )
}
