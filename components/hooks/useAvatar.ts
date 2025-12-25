'use client'
import { useEffect, useState } from 'react'

export function useAvatar() {
  const [seed, setSeed] = useState('dicemoji')

  const safeSeed = encodeURIComponent(seed.trim())

  const avatarUrl = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(seed)}`

  const download = async (type: 'svg' | 'png') => {
    const url = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(seed)}`
    const res = await fetch(url)
    const blob = await res.blob()

    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `avatar.${type}`
    a.click()
  }

  return { seed, setSeed, avatarUrl, download }
}
