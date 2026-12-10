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
                    dispatch(setUser(null))
                }

            } catch (error) {
                console.log(error)
            } finally {
                dispatch(setLoading(false))
            }
        }

        getUser()
    }, [dispatch])
}

export default getUser
