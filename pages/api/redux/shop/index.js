import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {get, post} from "../../network/AxiosService";
const initialState = {
    loading: false,
    posts: [],
    error: "",
};

export const fetchData = createAsyncThunk("shop", (params) => {
    return get(params);
});
export const fetchDataFilter = createAsyncThunk("shop", (params) => {
    return get(params);
});


const postSlice = createSlice({
    name: "shop",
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

    }
});

export default postSlice.reducer;
