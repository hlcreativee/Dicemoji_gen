'use client'

import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'

export default function AvatarDetailPage() {
  const { seed } = useParams<{ seed: string }>()

  const avatarSvg = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(seed)}`
  const avatarPng = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(seed)}`

  const download = async (url: string, filename: string) => {
    const res = await fetch(url)
    const blob = await res.blob()
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = filename
    a.click()
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center px-4">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
        
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Avatar: {seed}
        </h1>

        <div className="w-64 h-64 mx-auto relative mb-6">
          <Image
            src={avatarSvg}
            alt={seed}
            fill
            className="object-contain"
            unoptimized
          />
        </div>

        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => download(avatarSvg, `${seed}.svg`)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
          >
            Download SVG
          </button>

          <button
            onClick={() => download(avatarPng, `${seed}.png`)}
            className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition"
          >
            Download PNG
          </button>
        </div>

        <Link
          href="/gallery"
          className="text-sm text-indigo-600 hover:text-indigo-800"
        >
          Kembali ke Gallery
        </Link>
      </div>
    </main>
  )
}
