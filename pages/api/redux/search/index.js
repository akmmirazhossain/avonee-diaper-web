import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {get} from "../../network/AxiosService";
// import {fetchPosts} from "../../thunk/home";

const initialState = {
    loading: false,
    search: [],
    error: "",
};

export const fetchSearch = createAsyncThunk("search", (params) => {
    return get(params);
});


const postSlice = createSlice({
    name: "search",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchSearch.pending, (state) => {
            state.loading = true;
            state.search = [];
            state.error = "";
        });
        builder.addCase(fetchSearch.fulfilled, (state, action) => {
            state.loading = false;
            state.search = action.payload;
            state.error = "";
        });
        builder.addCase(fetchSearch.rejected, (state, action) => {
            state.loading = false;
            state.search = [];
            state.error = action.error;
        });

    }
});

export default postSlice.reducer;
