import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {get} from "../../network/AxiosService";
// import {fetchPosts} from "../../thunk/home";

const initialState = {
    loading: false,
    posts: [],
    error: "",
    detail: [],
    detailLoading: false,
    detailError: "",
};

export const fetchSpectrumList = createAsyncThunk("babies-under-spectrum/fetchSpectrumList", (params) => {
    return get(params);
});

export const fetchSpectrumListDetails = createAsyncThunk("babies-under-spectrum/fetchSpectrumListDetails", (params) => {
    return get(params);
});


const postSlice = createSlice({
    name: "babies-under-spectrum",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchSpectrumList.pending, (state) => {
            state.loading = true;
            state.posts = [];
            state.error = "";
        });
        builder.addCase(fetchSpectrumList.fulfilled, (state, action) => {
            state.loading = false;
            state.posts = action.payload;
            state.error = "";
        });
        builder.addCase(fetchSpectrumList.rejected, (state, action) => {
            state.loading = false;
            state.posts = [];
            state.error = action.error;
        });
        builder.addCase(fetchSpectrumListDetails.pending, (state, action) => {
            state.detailLoading = true;
            state.detail = [];
            state.detailError = "";
        });
        builder.addCase(fetchSpectrumListDetails.fulfilled, (state, action) => {
            state.detailLoading = false;
            state.detail = action.payload;
            state.detailError = "";
        });
        builder.addCase(fetchSpectrumListDetails.rejected, (state, action) => {
            state.detailLoading = false;
            state.detail = [];
            state.detailError = action.error;
        });
    }
});

export default postSlice.reducer;
