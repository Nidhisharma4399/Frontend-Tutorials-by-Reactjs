import { createSlice } from '@reduxjs/toolkit'

export const userSlice = createSlice({
  name: 'user',   // slice name
  initialState: {
    value: "Khushi"   // default name
  },
  reducers: {
    changeName: (state, action) => {
      state.value = action.payload
    }
  }
})

// Export action
export const { changeName } = userSlice.actions

// Export reducer
export default userSlice.reducer
