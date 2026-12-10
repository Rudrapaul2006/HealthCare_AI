import React, { useState } from 'react'
import { Home, Stethoscope, Menu, Bot, User, LogOut } from 'lucide-react'
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa'
import Authenticated_Nav from '../Authenticated_Navbar/Authenticated_Nav'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'
import { setUser } from '@/Redux/userSlice'

const AuthenticatedHome = () => {
    let [sidebarOpen, setSidebarOpen] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth >= 768 : true
    )
    let dispatch = useDispatch()
    let navigate = useNavigate()
    let { pathname } = useLocation()

    //User Logout :
    let logOut = async () => {
        try {
            let res = await axios.get(`${import.meta.env.VITE_user_endpoint}/logout`, { withCredentials: true })

            if (res.data.success) {
                localStorage.removeItem('token')
                toast.success(res.data.message)
                dispatch(setUser(null))
                navigate('/')
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || 'Something went wrong')
        }
    }

    return (
        <div className="flex h-dvh flex-col overflow-hidden bg-slate-50">
            <header className="shrink-0 z-40">
                <Authenticated_Nav />
            </header>

            <div className="flex flex-1 min-h-0 overflow-hidden">
                <aside className={`${sidebarOpen ? 'w-30 lg:w-64' : 'w-[60px]'} flex h-full shrink-0 flex-col overflow-y-auto border-r border-blue-100 bg-white shadow-sm transition-all duration-300`}>
                    <div className="flex justify-end px-3 pb-2 pt-4">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="rounded-lg bg-blue-50 p-2 text-blue-800 hover:bg-blue-100"
                        >
                            {sidebarOpen ? <FaAngleLeft size={20} /> : <FaAngleRight size={20} />}
                        </button>
                    </div>

                    <nav className="flex flex-1 flex-col justify-between pb-4">
                        <div className="mt-3 flex flex-col space-y-2 px-2">
                            <button
                                type="button"
                                onClick={() => navigate('/authenticated-home')}
                                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium ${pathname === '/authenticated-home' ? 'bg-blue-700 text-white shadow-sm shadow-blue-200'
                                    : 'text-gray-600 hover:bg-blue-100 hover:text-blue-800'}`}
                            >
                                <Home className="h-4 w-4 sm:h-5 sm:w-5" /> {sidebarOpen && <span className="text-[10px] lg:text-lg">Home</span>}
                            </button>

                            <button
                                type="button"
                                onClick={() => navigate('/health-diagnosis')}
                                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium ${pathname === '/health-diagnosis' ? 'bg-blue-700 text-white shadow-sm shadow-blue-200'
                                    : 'text-gray-600 hover:bg-blue-100 hover:text-blue-800'}`} >
                                <Stethoscope className="h-4 w-4 sm:h-5 sm:w-5" />
                                {sidebarOpen && <span className="text-[10px] lg:text-lg">Health Diagnosis</span>}
                            </button>

                            <button
                                type="button"
                                onClick={() => navigate('/ai-assistant')}
                                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium ${pathname === '/ai-assistant'
                                    ? 'bg-blue-700 text-white shadow-sm shadow-blue-200' : 'text-gray-600 hover:bg-blue-100 hover:text-blue-800'}`} >
                                <Bot className="h-4 w-4 sm:h-5 sm:w-5" />
                                {sidebarOpen && (<span className="text-[10px] lg:text-lg">AI Assistant</span>)}
                            </button>
                        </div>

                        <div className="flex flex-col space-y-2 px-2">
                            <button
                                type="button"
                                onClick={() => navigate('/profile')}
                                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium ${pathname === '/profile' ? 'bg-blue-700 text-white shadow-sm shadow-blue-200'
                                    : 'text-gray-600 hover:bg-blue-100 hover:text-blue-800'}`}  >
                                <User className="h-4 w-4 sm:h-5 sm:w-5" /> {sidebarOpen && <span className="text-[10px] lg:text-lg">Profile</span>}
                            </button>

                            <button
                                type="button"
                                onClick={logOut}
                                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                            >
                                <LogOut className="h-4 w-4 sm:h-5 sm:w-5" />
                                {sidebarOpen && <span className="text-[10px] lg:text-lg">Sign out</span>}
                            </button>
                        </div>
                    </nav>
                </aside>

                <section className="min-w-0 flex-1 overflow-y-auto p-2 sm:p-6 lg:p-8">
                    <Outlet />
                </section>
            </div>
        </div>
    )
}

export default AuthenticatedHome