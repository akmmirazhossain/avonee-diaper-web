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

export const fetchCalendarList = createAsyncThunk("pregnancy-calendar/fetchCalenderList", (params) => {
    return get(params);
});

export const fetchCalendarListDetails = createAsyncThunk("pregnancy-calendar/fetchCalendarListDetails", (params) => {
    return get(params);
});


const postSlice = createSlice({
    name: "pregnancy-calendar",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchCalendarList.pending, (state) => {
            state.loading = true;
            state.posts = [];
            state.error = "";
        });
        builder.addCase(fetchCalendarList.fulfilled, (state, action) => {
            state.loading = false;
            state.posts = action.payload;
            state.error = "";
        });
        builder.addCase(fetchCalendarList.rejected, (state, action) => {
            state.loading = false;
            state.posts = [];
            state.error = action.error;
        });
        builder.addCase(fetchCalendarListDetails.pending, (state, action) => {
            state.detailLoading = true;
            state.detail = [];
            state.detailError = "";
        });
        builder.addCase(fetchCalendarListDetails.fulfilled, (state, action) => {
            state.detailLoading = false;
            state.detail = action.payload;
            state.detailError = "";
        });
        builder.addCase(fetchCalendarListDetails.rejected, (state, action) => {
            state.detailLoading = false;
            state.detail = [];
            state.detailError = action.error;
        });
    }
});

export default postSlice.reducer;
