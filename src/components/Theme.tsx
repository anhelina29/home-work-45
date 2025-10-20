import React from "react";
import {useSelector, useDispatch} from "react-redux";
import Language from "./Language";
import {themeChanged} from "../redux/themeSlice";
import type { RootState, AppDispatch} from "../redux/store";

const Theme = () => {
    const theme = useSelector((state: RootState) => state.theme.value)
    const language = useSelector((state: RootState) => state.language.value)
    const dispatch = useDispatch<AppDispatch>();

    return (
        <div className={theme === 'dark' ? 'dark' : 'light'}>
            <div>
            <h2>Current theme: {theme}</h2>
            <button onClick={() => dispatch(themeChanged())}>Change theme</button>
            <h2>Current language: {language}</h2>
            <Language />
        </div>
        </div>
    )
}
export default Theme
