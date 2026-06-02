import Link from 'next/link'

const linkClass =
  'transition-all hover:text-neutral-800 dark:hover:text-neutral-200 flex align-middle relative py-1 px-2 m-1'

export function Navbar() {
  return (
    <aside className="-ml-[8px] mb-16 tracking-tight">
      <div className="lg:sticky lg:top-20">
        <nav
          className="flex flex-row items-start relative px-0 pb-0 fade md:overflow-auto scroll-pr-6 md:relative"
          id="nav"
        >
          <div className="flex flex-row space-x-0 pr-10">
            <Link href="/" className={linkClass}>
              dinkar
            </Link>
            <a href="#work" className={linkClass}>
              work
            </a>
            <a href="#faq" className={linkClass}>
              faq
            </a>
            <a
              href="https://cal.com/dinkar"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              book a call ↗
            </a>
          </div>
        </nav>
      </div>
    </aside>
  )
}
