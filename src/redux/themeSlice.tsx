import {createSlice} from "@reduxjs/toolkit";

interface ThemeState {
    value: 'light' | 'dark';
}

const initialState: ThemeState = {
    value: 'light'
};

export const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        themeChanged: (state) => {
            state.value = state.value === 'light' ? 'dark' : 'light';
        }
    },
})

export const {themeChanged} = themeSlice.actions;
export const themeReducer = themeSlice.reducer;