function SectionBackground({ image, light = false, fullBleed = false }) {
  return (
    <img
      src={image}
      alt=""
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 h-full object-cover object-center ${fullBleed ? 'inset-y-0 left-1/2 w-screen -translate-x-1/2' : 'inset-0 w-full'} ${light ? 'opacity-[0.1]' : 'opacity-[0.06]'}`}
    />
  )
}

export default SectionBackground
