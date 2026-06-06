import { configureStore, createSlice } from "@reduxjs/toolkit";

// Create a slice (state + reducer + actions)
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1 },   // ✅ correct
    decrement: (state) => { state.value -= 1 },   // ✅ correct
  },
});

// Export actions
export const { increment, decrement } = counterSlice.actions;

// Create store
export const store = configureStore({
  reducer: { counter: counterSlice.reducer },
});
