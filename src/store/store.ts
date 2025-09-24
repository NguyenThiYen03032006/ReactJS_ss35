import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../features/counter/counterSlice'
import randomNumberReducer from '../features/RandomNumber/RandomNumberSlice'
import themeReducer from '../features/Theme/ThemeSlice'
import modeReducer from '../features/Mode/ModeSlice'
import navbarReducer from '../features/Navbar/NavbarSlice'
import languageReducer from '../features/Language/LanguageSlice'
import favorReducer from '../features/ListFavorites/ListFavoritesSlice'
export const store=configureStore({
    reducer:{
        counter: counterReducer,
        randomNumber: randomNumberReducer,
        theme: themeReducer,
        mode: modeReducer,
        navbar: navbarReducer,
        language: languageReducer,
        favor: favorReducer
    }
})

// type State
export type RootState= ReturnType<typeof store.getState>