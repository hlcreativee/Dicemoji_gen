'use client'

type Props = React.InputHTMLAttributes<HTMLInputElement>

export default function Input(props: Props) {
  return (
    <input
      {...props}
      className="
        w-full
        px-4 py-2
        border border-gray-300
        rounded-md
        bg-white
        text-gray-800
        placeholder-gray-400
        focus:outline-none
        focus:ring-2
        focus:ring-indigo-500
      "
    />
  )
}
