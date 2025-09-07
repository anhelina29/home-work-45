import {createSlice} from "@reduxjs/toolkit";

export const languageSlice = createSlice({
    name: "language",
    initialState: {
        value: 'english',
    },
    reducers: {
        changeLanguage: (state) => {
            state.value = state.value === 'ukrainian' ? 'english' : 'ukrainian';
        }
    },
})

export const {changeLanguage} = languageSlice.actions;

export const languageReducer = languageSlice.reducer;