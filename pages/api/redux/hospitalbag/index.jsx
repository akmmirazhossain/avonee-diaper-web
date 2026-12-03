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

export const fetchHospitalBag = createAsyncThunk("hospital", (params) => {
    return get(params);
});



const postSlice = createSlice({
    name: "hospital",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchHospitalBag.pending, (state) => {
            state.loading = true;
            state.posts = [];
            state.error = "";
        });
        builder.addCase(fetchHospitalBag.fulfilled, (state, action) => {
            state.loading = false;
            state.posts = action.payload;
            state.error = "";
        });
        builder.addCase(fetchHospitalBag.rejected, (state, action) => {
            state.loading = false;
            state.posts = [];
            state.error = action.error;
        });
    }
});

export default postSlice.reducer;
