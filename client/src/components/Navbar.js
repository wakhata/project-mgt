import { SearchIcon, PanelLeft } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../features/themeSlice'
import { MoonIcon, SunIcon } from 'lucide-react'
// import { assets } from '../assets/assets'
import { UserButton } from '@clerk/react'

const Navbar = ({ isSidebarOpen, setIsSidebarOpen }) => {

  const dispatch = useDispatch();
  const { theme } = useSelector(state => state.theme);

  return (
    <div className="w-full flex-shrink-0 border-b border-gray-200 bg-white px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900 sm:px-6 sm:py-3 xl:px-12">
      <div className="flex w-full min-w-0 items-center justify-between gap-3">
        {/* Left section */}
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-4">
          {/* Menu: opens navigation drawer below md breakpoint */}
          <button
            type="button"
            onClick={() => setIsSidebarOpen((prev) => !prev)}
            className="shrink-0 rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100 dark:text-white dark:hover:bg-zinc-800 md:hidden"
            aria-expanded={isSidebarOpen}
            aria-controls="app-navigation"
            aria-label={isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <PanelLeft size={20} />
          </button>

          {/* Search Input */}
          <div className="relative min-w-0 flex-1 md:max-w-sm lg:max-w-md">
            <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-400 size-3.5" />
            <input
              type="search"
              placeholder="Search projects, tasks..."
              className="w-full rounded-md border border-gray-300 bg-white py-2 pr-3 pl-8 text-sm text-gray-900 transition placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-400 sm:pr-4"
            />
          </div>
        </div>

        {/* Right section */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          {/* Theme Toggle */}
          <button type="button" onClick={() => dispatch(toggleTheme())} className="flex size-8 items-center justify-center rounded-lg bg-white shadow transition hover:scale-105 active:scale-95 dark:bg-zinc-800">
            {
              theme === "light"
                ? (<MoonIcon className="size-4 text-gray-800 dark:text-gray-200" />)
                : (<SunIcon className="size-4 text-yellow-400" />)
            }
          </button>

          {/* User Button */}
          <UserButton />
        </div>
      </div>
    </div>
  )
}

export default Navbar
