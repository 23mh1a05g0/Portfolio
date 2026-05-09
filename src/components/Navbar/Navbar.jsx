import { useState } from "react"
import { HiMenu, HiX } from "react-icons/hi"
import { Link } from "react-scroll"

const Navbar = () => {
  const [open, setOpen] = useState(false)

  const navItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Contact",
  ]

  return (
    <header
      className="
        fixed top-0 left-0 w-full z-50
        backdrop-blur-2xl
        bg-black/60
        border-b border-red-500/10
      "
    >
      <nav
        className="
          max-w-7xl mx-auto
          px-6 md:px-10 lg:px-16
          h-20 flex items-center justify-between
        "
      >
        <span
          className="
            text-3xl font-bold
            bg-gradient-to-r
            from-red-200
            to-red-500
            bg-clip-text
            text-transparent
          "
        >
          KV.
        </span>

        <ul className="hidden md:flex gap-8 text-slate-300">
          {navItems.map((item) => (
            <li key={item}>
              <Link
                to={item.toLowerCase()}
                smooth
                duration={500}
                className="
                  cursor-pointer hover:text-red-400
                  transition-all
                "
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        <button
          aria-label="Open navigation menu"
          className="md:hidden text-white text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-black px-6 pb-6">
          <ul className="flex flex-col gap-5 text-slate-300">
            {navItems.map((item) => (
              <li key={item}>
                <Link
                  to={item.toLowerCase()}
                  smooth
                  duration={500}
                  onClick={() => setOpen(false)}
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}

export default Navbar
