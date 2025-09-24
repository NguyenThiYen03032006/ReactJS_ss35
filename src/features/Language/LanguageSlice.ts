import { createSlice } from "@reduxjs/toolkit"

interface LanguageState{
    value: boolean
}
const initialState:LanguageState={
    value:true
}

const LanguageSlice=createSlice({
    name:'language',
    initialState,
    reducers:{
        languageEN:((state)=>{state.value=false}),
        languageVI:((state)=>{state.value=true})
    }
})

export const {languageEN,languageVI}=LanguageSlice.actions
export default LanguageSlice.reducer