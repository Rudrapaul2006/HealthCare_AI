import { createSlice } from '@reduxjs/toolkit';

export let userSlice = createSlice({
    name: 'user',
    initialState: {
        user: null,
        isAuthenticated: false,
        loading: true,  // start true so App.jsx waits for auth check before rendering routes
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload
            state.isAuthenticated = Boolean(action.payload)
        },
        setLoading: (state, action) => {
            state.loading = action.payload
        }
    }
})

export let { setUser, setLoading } = userSlice.actions
export default userSlice.reducer
