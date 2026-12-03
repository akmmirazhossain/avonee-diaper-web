import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { get } from "../../network/AxiosService";
// import {fetchPosts} from "../../thunk/home";

const initialState = {
    loading: false,
    posts: [],
    size: [],
    error: "",
};

export const fetchData = createAsyncThunk("diaperSize", (params) => {
    return get(params);
});

export const fetchDataSize = createAsyncThunk("about_size", (params) => {
    return get(params);
});


const postSlice = createSlice({
    name: "diaper-size-guide",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchData.pending, (state) => {
            state.loading = true;
            state.posts = [];
            state.error = "";
        });
        builder.addCase(fetchData.fulfilled, (state, action) => {
            state.loading = false;
            state.posts = action.payload;
            state.error = "";
        });
        builder.addCase(fetchData.rejected, (state, action) => {
            state.loading = false;
            state.posts = [];
            state.error = action.error;
        });



        builder.addCase(fetchDataSize.pending, (state) => {
            state.loading = true;
            state.size = [];
            state.error = "";
        });
        builder.addCase(fetchDataSize.fulfilled, (state, action) => {
            state.loading = false;
            state.size = action.payload;
            state.error = "";
        });
        builder.addCase(fetchDataSize.rejected, (state, action) => {
            state.loading = false;
            state.size = [];
            state.error = action.error;
        });

    }
});

export default postSlice.reducer;
