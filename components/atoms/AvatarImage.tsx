import Image from 'next/image'

type Props = {
  seed: string
  size?: number
}

export default function AvatarImage({ seed, size = 150 }: Props) {
  const url = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(seed)}`

  return (
    <Image
      src={url}
      alt={seed}
      width={size}
      height={size}
      unoptimized
    />
  )
}
