import { useState } from 'react'
import { createPortal } from 'react-dom'
import { FcGoogle } from 'react-icons/fc'
import { VscThreeBars } from 'react-icons/vsc'
import { IoClose } from 'react-icons/io5'
import { FaHeartbeat } from 'react-icons/fa'
import { useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { app } from '../Firebase/auth'
import { setLoading, setUser } from '../Redux/userSlice'
import { useDispatch } from 'react-redux'
import toast from 'react-hot-toast'

let AuthModal = ({ mode, onClose, onSwitch, userLogin, googleSignUp }) => {
  if (!mode) return null

  let isLogin = mode === 'login'

  return createPortal(
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 px-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 transition hover:text-gray-700"
        >
          <IoClose className="text-2xl" />
        </button>

        <div className="mb-6 flex flex-col items-center gap-2 text-center">
          <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600">
            <FaHeartbeat className="text-2xl text-white" />
          </div>

          <h2 className="text-xl font-bold text-blue-900">
            {isLogin ? 'Sign in to HealthcareAI' : 'Sign up for HealthcareAI'}
          </h2>

          <p className="text-sm text-gray-500">
            {isLogin
              ? 'Welcome back! Continue with your Google account.'
              : 'Create your account to get started.'}
          </p>
        </div>

        <button
          type="button"
          onClick={isLogin ? userLogin : googleSignUp}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 hover:shadow-md active:scale-95"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm">
            <FcGoogle className="text-lg" />
          </span>
          {isLogin ? 'Sign in with Google' : 'Sign up with Google'}
        </button>

        <p className="mt-5 text-center text-sm text-gray-500">
          {isLogin ? (
            <>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => onSwitch('signup')}
                className="font-semibold text-blue-600 hover:underline"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Have an account?{' '}
              <button
                type="button"
                onClick={() => onSwitch('login')}
                className="font-semibold text-blue-600 hover:underline"
              >
                Sign in
              </button>
            </>
          )}
        </p>

        <p className="mt-6 text-center text-xs text-gray-400">
          By continuing, you agree to HealthcareAI&apos;s Terms & Privacy Policy.
        </p>
      </div>
    </div>,
    document.body
  )
}

const Navbar = () => {
  let navigate = useNavigate()
  let dispatch = useDispatch()
  let location = useLocation()

  let [isMenuOpen, setIsMenuOpen] = useState(false)
  let [authMode, setAuthMode] = useState(null)

  let navLinks = [
    { path: '/', label: 'Home' },
    { path: '/features', label: 'Features' },
    { path: '/how-it-works', label: 'How It Works' },
  ]

  let handleNavigate = (path) => {
    navigate(path)
    setIsMenuOpen(false)
  }

  let openAuth = (mode) => {
    setAuthMode(mode)
    setIsMenuOpen(false)
  }

  let isActive = (path) => location.pathname === path

  // User Sign in :
  let userLogin = async () => {
    try {
      dispatch(setLoading(true))

      let provider = new GoogleAuthProvider()
      let auth = getAuth(app)
      let googleData = await signInWithPopup(auth, provider)

      let res = await axios.post(`${import.meta.env.VITE_user_endpoint}/login`, { email: googleData?.user?.email }, { withCredentials: true })

      if (res.data.success) {
        if (res.data.token) {
          localStorage.setItem('token', res.data.token)
        }
        toast.success(res.data.message || 'Login Successful')
        dispatch(setUser(res.data.user))
        setAuthMode(null)
        navigate('/authenticated-home')
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || error?.message || 'Something went wrong')
    } finally {
      dispatch(setLoading(false))
    }
  }

  //User Sign Up :
  let googleSignUp = async () => {
    try {
      dispatch(setLoading(true))
      let provider = new GoogleAuthProvider()
      let auth = getAuth(app)
      let googleData = await signInWithPopup(auth, provider)

      let res = await axios.post( `${import.meta.env.VITE_user_endpoint}/register`,
        { email: googleData.user.email, name: googleData.user.displayName, avatar: googleData.user.photoURL}, { withCredentials: true })

      if (res.data.success) {
        if (res.data.token) {
          localStorage.setItem('token', res.data.token)
        }
        toast.success(res.data.message || 'Registration Successful')
        dispatch(setUser(res.data.user))
        setAuthMode(null)
        navigate('/authenticated-home')
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Something went wrong')
    } finally {
      dispatch(setLoading(false))
    }
  }

  return (
    <div className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur-sm transition-shadow duration-300 hover:shadow-md">
      <div className="relative mx-2 flex h-20 items-center justify-between px-2 lg:mx-20">
        <div className="group flex cursor-pointer items-center gap-3 text-2xl font-bold text-blue-900 lg:text-3xl" >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 transition-transform group-hover:scale-105 lg:h-12 lg:w-12">
            <FaHeartbeat className="text-xl text-white lg:text-2xl" />
          </div>

          <div>
            <div>HealthcareAI</div>
            <p className="text-xs font-medium text-gray-500 lg:text-sm">
              Smart Health Assistant
            </p>
          </div>
        </div>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-3 md:flex">
          {navLinks.map(({ path, label }) => (
            <button
              key={path}
              type="button"
              onClick={() => navigate(path)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${isActive(path)
                ? 'border-blue-300 bg-blue-100 text-blue-600'
                : 'border-transparent text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={() => openAuth('login')}
            className="text-sm font-semibold text-gray-700 transition hover:text-blue-600"
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => openAuth('signup')}
            className="flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md active:scale-95"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white">
              <FcGoogle className="text-xs" />
            </span>
            Sign up with Google
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg p-2 text-blue-900 transition hover:bg-blue-50 active:scale-90 md:hidden"
        >
          {isMenuOpen ? (
            <IoClose className="text-3xl" />
          ) : (
            <VscThreeBars className="text-2xl" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-5 py-5 shadow-sm md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map(({ path, label }) => (
              <button
                key={path}
                type="button"
                onClick={() => handleNavigate(path)}
                className={`rounded-lg border px-3 py-2.5 text-left font-semibold transition ${isActive(path)
                  ? 'border-blue-300 bg-blue-100 text-blue-600'
                  : 'border-transparent text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}>
                {label}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-gray-200 pt-4">
            <button
              type="button"
              onClick={() => openAuth('login')}
              className="w-full rounded-md border border-blue-300 px-3 py-2.5 text-left font-semibold text-gray-700 hover:bg-blue-50"
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => openAuth('signup')}
              className="flex w-full items-center gap-2 rounded-md bg-blue-600 px-3 py-2.5 font-semibold text-white transition hover:bg-blue-700"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white">
                <FcGoogle className="text-xs" />
              </span>
              Sign up with Google
            </button>
          </div>
        </div>
      )}

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitch={setAuthMode}
        userLogin={userLogin}
        googleSignUp={googleSignUp}
      />
    </div>
  )
}

export default Navbar