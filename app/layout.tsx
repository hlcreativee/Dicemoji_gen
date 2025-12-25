import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dicemoji Creator',
  description: 'Aplikasi pembuat avatar menggunakan DiceBear',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
