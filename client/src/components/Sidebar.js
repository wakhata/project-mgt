import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import MyTaskSidebar from './MyTaskSidebar'
import ProjectsSidebar from './ProjectsSidebar'
import WorkspaceDropdown from './WorkspaceDropdown'
import { FolderOpenIcon, LayoutDashboardIcon, SettingsIcon, UsersIcon } from 'lucide-react'

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {

    const menuItems = [
        { name: 'Dashboard', href: '/', icon: LayoutDashboardIcon },
        { name: 'Projects', href: '/projects', icon: FolderOpenIcon },
        { name: 'Team', href: '/team', icon: UsersIcon },
    ]

    const sidebarRef = useRef(null)
    const location = useLocation()

    useEffect(() => {
        setIsSidebarOpen(false)
    }, [location.pathname, location.search, setIsSidebarOpen])

    return (
        <aside
            ref={sidebarRef}
            id="app-navigation"
            className={[
                'flex shrink-0 flex-col border-r border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-900',
                'h-dvh md:static md:z-10 md:min-w-[17rem] md:translate-x-0 md:shadow-none',
                'max-md:fixed max-md:top-0 max-md:left-0 max-md:z-50 max-md:h-dvh max-md:w-[min(18rem,90vw)] max-md:max-w-[90vw]',
                'max-md:overflow-y-auto max-md:overscroll-y-contain max-md:shadow-2xl',
                'max-md:transition-transform max-md:duration-200 max-md:ease-out',
                isSidebarOpen ? 'max-md:translate-x-0' : 'max-md:-translate-x-full',
            ].join(' ')}
        >
            <WorkspaceDropdown />
            <hr className='border-gray-200 dark:border-zinc-800' />
            <div className='flex-1 overflow-y-scroll no-scrollbar flex flex-col'>
                <div>
                    <div className='p-4'>
                        {menuItems.map((item) => (
                            <NavLink to={item.href} key={item.name} className={({ isActive }) => `flex items-center gap-3 py-2 px-4 text-gray-800 dark:text-zinc-100 cursor-pointer rounded transition-all  ${isActive ? 'bg-gray-100 dark:bg-zinc-900 dark:bg-gradient-to-br dark:from-zinc-800 dark:to-zinc-800/50  dark:ring-zinc-800' : 'hover:bg-gray-50 dark:hover:bg-zinc-800/60'}`} >
                                <item.icon size={16} />
                                <p className='text-sm truncate'>{item.name}</p>
                            </NavLink>
                        ))}
                        <button className='flex w-full items-center gap-3 py-2 px-4 text-gray-800 dark:text-zinc-100 cursor-pointer rounded hover:bg-gray-50 dark:hover:bg-zinc-800/60 transition-all'>
                            <SettingsIcon size={16} />
                            <p className='text-sm truncate'>Settings</p>
                        </button>
                    </div>
                    <MyTaskSidebar />
                    <ProjectsSidebar />
                </div>


            </div>

        </aside>
    )
}

export default Sidebar
