import { configureStore } from "@reduxjs/toolkit";
import taskSlice from "./reducers"

export default configureStore({
    reducer: {
        user: taskSlice,
    },
});