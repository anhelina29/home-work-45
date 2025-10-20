import React from "react";
import {useDispatch} from "react-redux";
import {changeLanguage} from "../redux/languageSlice";
import type {AppDispatch} from "../redux/store";

const Language = () => {
    const dispatch = useDispatch<AppDispatch>();

    return (
        <div>
            <button onClick={() => dispatch(changeLanguage())}>Change language</button>
        </div>
    )
}
export default Language
