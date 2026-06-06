import { configureStore } from "@reduxjs/toolkit";
import userReducer from '../../features/userSlice'; // adjust path if needed

export default configureStore({
  reducer: {
    user: userReducer,   // registered as user
  },
});
