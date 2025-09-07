import React from "react";
import {useSelector, useDispatch} from "react-redux";
import Language from "./Language";
import {themeChanged} from "../redux/themeSlice";

const Theme = () => {
    const theme = useSelector(state => state.theme.value)
    const language = useSelector(state => state.language.value)
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Current theme: {theme}</h2>
            <button onClick={() => dispatch(themeChanged())}>Change theme</button>
            <h2>Current language: {language}</h2>
            <Language />
        </div>
    )
}
export default Theme
