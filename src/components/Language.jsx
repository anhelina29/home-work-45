import React from "react";
import {useSelector, useDispatch} from "react-redux";
import {changeLanguage} from "../redux/languageSlice";

const Language = () => {
    const language = useSelector(state => state.language.value)
    const dispatch = useDispatch();

    return (
        <div>
            <button onClick={() => dispatch(changeLanguage())}>Change language</button>

        </div>
    )
}
export default Language
