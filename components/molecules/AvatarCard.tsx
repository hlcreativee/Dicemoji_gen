import Link from 'next/link'
import AvatarImage from '@/components/atoms/AvatarImage'

export default function AvatarCard({ seed }: { seed: string }) {
  return (
    <Link href={`/avatar/${seed}`} className="text-center">
      <AvatarImage seed={seed} />
      <p className="mt-2 text-sm">{seed}</p>
    </Link>
  )
}
