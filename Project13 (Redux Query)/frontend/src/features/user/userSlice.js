import { createSlice } from '@reduxjs/toolkit'

export const userSlice = createSlice({
  name: 'user',
  initialState: {
   value:"Nidhi"
  },
  reducers: { 
    userName : (state , action)=>{
        state.value = action.payload
    }
  }
})

// Action creators are generated for each case reducer function
export const {userName } = userSlice.actions

export default userSlice.reducer