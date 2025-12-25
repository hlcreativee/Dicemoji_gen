import AvatarCard from '@/components/molecules/AvatarCard'

function randomSeeds(count: number) {
  return Array.from({ length: count }, (_, i) => `Avatar${i}${Math.random().toString(36).slice(2, 5)}`)
}

export default function GalleryGrid() {
  const seeds = randomSeeds(12)

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {seeds.map((seed) => (
        <AvatarCard key={seed} seed={seed} />
      ))}
    </div>
  )
}
