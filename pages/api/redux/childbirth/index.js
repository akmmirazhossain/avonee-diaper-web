import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { get } from "../../network/AxiosService";
// import {fetchPosts} from "../../thunk/home";

const initialState = {
    loading: false,
    posts: [],
    error: "",
};

export const fetchChildbirthData = createAsyncThunk("Childbirth", (params) => {
    return get(params);
});


const postSlice = createSlice({
    name: "Childbirth",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchChildbirthData.pending, (state) => {
            state.loading = true;
            state.posts = [];
            state.error = "";
        });
        builder.addCase(fetchChildbirthData.fulfilled, (state, action) => {
            state.loading = false;
            state.posts = action.payload;
            state.error = "";
        });
        builder.addCase(fetchChildbirthData.rejected, (state, action) => {
            state.loading = false;
            state.posts = [];
            state.error = action.error;
        });

    }
});

export default postSlice.reducer;
