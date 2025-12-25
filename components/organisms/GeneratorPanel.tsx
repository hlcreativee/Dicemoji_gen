'use client'

import Input from '@/components/atoms/Input'
import AvatarImage from '@/components/atoms/AvatarImage'
import { useAvatar } from '@/components/hooks/useAvatar'

export default function GeneratorPanel() {
  const { seed, setSeed } = useAvatar()

  return (
   <div className="flex flex-col items-center gap-6">
      
      <div className="w-64 h-64 flex items-center justify-center">
        <AvatarImage seed={seed} size={300} />
      </div>

      <div className="w-full max-w-sm">
        <Input
          value={seed}
          onChange={(e) => setSeed(e.target.value)}
          placeholder="Masukkan nama"
        />
      </div>
    </div>
  )
}
