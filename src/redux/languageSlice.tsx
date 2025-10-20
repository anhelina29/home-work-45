import {createSlice} from "@reduxjs/toolkit";

interface LanguageState {
    value: 'ukrainian' | 'english'
}

const initialState: LanguageState = {
    value: 'english',
}

export const languageSlice = createSlice({
    name: "language",
    initialState,
    reducers: {
        changeLanguage: (state) => {
            state.value = state.value === 'ukrainian' ? 'english' : 'ukrainian';
        }
    },
})

export const {changeLanguage} = languageSlice.actions;

export const languageReducer = languageSlice.reducer;