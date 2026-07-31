export default function Divider() {
  return (
    <div className="flex items-center justify-center gap-4 my-2" aria-hidden="true">
      <span className="w-16 md:w-24 h-[1px] bg-gold-line" />
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gold">
        <path
          d="M12 2L14.5 9H21.5L15.5 13.5L18 20.5L12 16L6 20.5L8.5 13.5L2.5 9H9.5L12 2Z"
          fill="currentColor"
          opacity="0.85"
        />
      </svg>
      <span className="w-16 md:w-24 h-[1px] bg-gold-line" />
    </div>
  )
}
