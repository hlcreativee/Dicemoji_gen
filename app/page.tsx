import GeneratorPanel from '@/components/organisms/GeneratorPanel'
import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center px-4">
      <div className="w-full max-w-4xl bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-800">
            Dicemoji Creator
          </h1>
        </div>

        <GeneratorPanel />

        <div className="text-center mt-8">
          <Link
            href="/gallery"
            className="inline-block text-sm font-medium text-indigo-600 hover:text-indigo-800 transition"
          >
            Lihat Gallery
          </Link>
        </div>
      </div>
    </main>
  )
}
