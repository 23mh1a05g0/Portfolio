const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-14 text-center">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[Space_Grotesk] bg-gradient-to-r from-white via-red-200 to-red-500 bg-clip-text text-transparent inline-block pb-2">
        {title}
      </h2>

      {subtitle && (
        <p className="text-zinc-400 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionTitle
