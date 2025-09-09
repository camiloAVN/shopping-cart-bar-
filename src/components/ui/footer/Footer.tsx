import Link from "next/link"

export const Footer = () => {
  return (
    <div className="flex w-full justify-center text-xs mb-5">
      <Link href='./' className="text-gray-300">
        <span>Xeinth</span>
        <span> | AI agents - </span>
        <span>{new Date().getFullYear()}</span>

      </Link>

    </div>
  )
}
