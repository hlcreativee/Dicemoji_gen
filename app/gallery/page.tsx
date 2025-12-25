import GalleryGrid from '@/components/organisms/GalleryGrid'
import Link from 'next/link'

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4 py-12">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8">
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-800">
              Gallery Inspirasi
            </h1>
            <p className="mt-1 text-gray-600 text-sm">
              Pilih avatar untuk melihat detail dan mengunduh
            </p>
          </div>

          <Link
            href="/"
            className="mt-4 md:mt-0 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-800 transition"
          >
            Kembali ke Generator
          </Link>
        </div>

        <GalleryGrid />
      </div>
    </main>
  )
}
