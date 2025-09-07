import {createSlice} from "@reduxjs/toolkit";

export const themeSlice = createSlice({
    name: "theme",
    initialState: {
        value: "light",
    },
    reducers: {
        themeChanged: (state) => {
            state.value = state.value === 'light' ? 'dark' : 'light';
        }
    },
})

export const {themeChanged} = themeSlice.actions;
export const themeReducer = themeSlice.reducer;