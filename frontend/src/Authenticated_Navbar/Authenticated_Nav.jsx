import React from 'react'
import { setUser } from '../Redux/userSlice'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'
import { HeartPulse } from 'lucide-react'
import axios from 'axios'

const Authenticated_Nav = () => {
  let dispatch = useDispatch()
  let navigate = useNavigate()
  let user = useSelector((state) => state.user)

  //User Logout :
  let logOut = async () => {
    try {
      let res = await axios.get(  `${import.meta.env.VITE_user_endpoint}/logout`, { withCredentials: true } )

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
    <nav className="w-full border-b border-blue-100 bg-white/80 shadow-md backdrop-blur-sm">
      <div className="mx-4 flex items-center justify-between py-3 sm:mx-6 lg:mx-25">
        <button type="button"
          // onClick={() => navigate('/authenticatedHome')}
          className="group flex items-center gap-2 text-left font-bold text-blue-900 sm:gap-3" >

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 transition-transform group-hover:scale-105 sm:h-11 sm:w-11">
            <HeartPulse className="text-lg text-white sm:text-xl" />
          </div>

          <div>
            <div className="text-xl sm:text-2xl lg:text-3xl">HealthcareAI</div>
            <p className="hidden text-xs font-medium text-gray-500 sm:block lg:text-sm">  Smart Health Assistant </p>
          </div>
        </button>

        <Popover>

          <PopoverTrigger asChild>

            <button type="button"
              aria-label="Open user menu"
              className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-blue-600" >

              <img src={  user?.user?.avatar || 'https://ui-avatars.com/api/?name=User&background=2563eb&color=ffffff&size=128' }
                alt="Profile"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>

          </PopoverTrigger>

          {/* <PopoverContent side="bottom" align="end" sideOffset={12} className="w-56 rounded-xl border border-blue-100 bg-white p-2 shadow-lg" >

            <p className="px-2 py-1 text-sm font-semibold"> {user?.user?.name || 'User'} </p>
            <p className="px-2 pb-2 text-xs text-gray-500">  {user?.user?.email || 'No email'} </p>

            <div className="border-t border-blue-100 pt-1">
              <button  type="button" className="w-full rounded-md px-2 py-2 text-left text-sm hover:bg-blue-50" > Profile </button>

              <button type="button"
                onClick={logOut}
                className="w-full rounded-md px-2 py-2 text-left text-sm text-red-600 hover:bg-red-50" >
                Sign out
              </button>
            </div>

          </PopoverContent> */}

        </Popover>
      </div>
    </nav>
  )
}

export default Authenticated_Nav