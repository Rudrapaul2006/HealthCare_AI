import axios from 'axios'
import { useEffect } from 'react'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux'
import { setLoading, setUser } from '../Redux/userSlice'


const getUser = () => {
    let dispatch = useDispatch()

    useEffect(() => {
        let getUser = async () => {
            try {
                dispatch(setLoading(true))

                let res = await axios.get(`${import.meta.env.VITE_user_endpoint}/getuser`, { withCredentials: true })

                if (res.data.success) {
                    dispatch(setUser(res.data.user))
                } else {
                    localStorage.removeItem('token')
                    dispatch(setUser(null))
                }

            } catch (error) {
                console.log(error)
                if (error?.response?.status === 401) {
                    localStorage.removeItem('token')
                }
                dispatch(setUser(null))
            } finally {
                dispatch(setLoading(false))
            }
        }

        getUser()
    }, [dispatch])
}

export default getUser
