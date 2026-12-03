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

export const fetchHinghRisk = createAsyncThunk("high-risk-pregnancy/fetchHinghRisk", (params) => {
    return get(params);
});

export const fetchHinghRiskDetail = createAsyncThunk("high-risk-pregnancy/fetchHinghRiskDetail", (params) => {
    return get(params);
});


const postSlice = createSlice({
    name: "high-risk-pregnancy",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchHinghRisk.pending, (state) => {
            state.loading = true;
            state.posts = [];
            state.error = "";
        });
        builder.addCase(fetchHinghRisk.fulfilled, (state, action) => {
            state.loading = false;
            state.posts = action.payload;
            state.error = "";
        });
        builder.addCase(fetchHinghRisk.rejected, (state, action) => {
            state.loading = false;
            state.posts = [];
            state.error = action.error;
        });
        builder.addCase(fetchHinghRiskDetail.pending, (state, action) => {
            state.detailLoading = true;
            state.detail = [];
            state.detailError = "";
        });
        builder.addCase(fetchHinghRiskDetail.fulfilled, (state, action) => {
            state.detailLoading = false;
            state.detail = action.payload;
            state.detailError = "";
        });
        builder.addCase(fetchHinghRiskDetail.rejected, (state, action) => {
            state.detailLoading = false;
            state.detail = [];
            state.detailError = action.error;
        });
    }
});

export default postSlice.reducer;
