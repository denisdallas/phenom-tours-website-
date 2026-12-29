"use client"

import { useEffect, useRef, useState } from "react"

export function HeroMedia({ videoUrl, imageUrl }: { videoUrl?: string; imageUrl?: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => {
      setPlaying(false)
      setEnabled(Boolean(videoUrl) && !motion.matches)
    }
    update()
    motion.addEventListener("change", update)
    return () => motion.removeEventListener("change", update)
  }, [videoUrl])

  useEffect(() => {
    if (enabled && video.current) void video.current.play().catch(() => setPlaying(false))
  }, [enabled])

  return <>
    <img className="home-hero-image" src={imageUrl || "/media/safari-hero.jpg"} alt="" fetchPriority="high" />
    {enabled && videoUrl && <video ref={video} className={"home-hero-video" + (playing ? " is-playing" : "")}
      src={videoUrl} muted autoPlay loop playsInline preload="metadata" aria-hidden="true"
      onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)} />}
  </>
}
