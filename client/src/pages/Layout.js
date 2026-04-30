import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loadTheme } from '../features/themeSlice'
import { Loader2Icon } from 'lucide-react'
import { SignIn, useUser } from '@clerk/react'

const MD_UP = '(min-width: 768px)'

const Layout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const { loading } = useSelector((state) => state.workspace)
    const dispatch = useDispatch()
    const { user, isLoaded } = useUser()
    
    // Initial load of theme
    useEffect(() => {
        dispatch(loadTheme())
    }, [dispatch]);

    useEffect(() => {
        const mq = window.matchMedia(MD_UP)
        const closeOnDesktop = () => {
            if (mq.matches) setIsSidebarOpen(false)
        }
        mq.addEventListener('change', closeOnDesktop)
        closeOnDesktop()
        return () => mq.removeEventListener('change', closeOnDesktop)
    }, [])

    useEffect(() => {
        if (!isSidebarOpen) return
        if (!window.matchMedia('(max-width: 767px)').matches) return
        const prev = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = prev
        }
    }, [isSidebarOpen])

    useEffect(() => {
        if (!isSidebarOpen) return
        const onKey = (e) => {
            if (e.key === 'Escape') setIsSidebarOpen(false)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [isSidebarOpen])

    if (loading) return (
        <div className='flex h-dvh min-h-0 items-center justify-center bg-white dark:bg-zinc-950'>
            <Loader2Icon className="size-7 text-blue-500 animate-spin" />
        </div>
    )

    if (!isLoaded) return (
        <div className='flex h-dvh min-h-0 items-center justify-center bg-white dark:bg-zinc-950'>
            <Loader2Icon className="size-7 text-blue-500 animate-spin" />
        </div>
    )

    if (!user) {
        return (
            <div className='flex h-dvh min-h-0 items-center justify-center bg-white dark:bg-zinc-950'>
                <SignIn />
            </div>
        )
    }

    return (
        <div className="relative flex h-dvh min-h-0 w-full bg-white dark:bg-zinc-950 text-gray-900 dark:text-slate-100">
            {isSidebarOpen && (
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    className="fixed inset-0 z-40 bg-zinc-950/50 backdrop-blur-[2px] md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
            <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                <Navbar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
                <div className="flex min-h-0 w-full flex-1 overflow-y-auto overscroll-y-contain p-4 sm:p-6 xl:p-8 xl:px-12">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default Layout
