import {combineReducers, configureStore} from "@reduxjs/toolkit";
import {createWrapper, HYDRATE} from "next-redux-wrapper";
import homeReducer from '../redux/home';
import postReducer from '../redux/post';
import aboutReducer from '../redux/about';
import productReducer from '../redux/products';
import pregnancyReducer from '../redux/pregnancy';
import pregnancyListReducer from '../redux/pregnancylist';
import parentingReducer from '../redux/parenting';
import parentinglistReducer from '../redux/parentinglist';
import childBirthReducer from '../redux/childbirth';
import babyDevelopmentReducer from '../redux/babydevelopment';
import hospitalBagCheckList from '../redux/hospitalbag';
import guidePrintable from '../redux/guideprintable';
import pregnancyCalendar from '../redux/pregnancy-calendar';
import contactReducer from '../redux/contact';
import storiesReducer from '../redux/stories';
import shopReducer from '../redux/shop';
import highRiskReducer from '../redux/high-risk';
import sleepReducer from '../redux/sleep';
import spectrumReducer from '../redux/spectrum';
import searchReducer from '../redux/search';
import diaperReducer from '../redux/diapersize';


// this is to set a flag for initial server renders
export const SET_IS_SERVER = 'SET_IS_SERVER'

function serverCheck(state = {isServer: false}, action) {
    const {type} = action
    switch (type) {
        case SET_IS_SERVER: {
            return {...state, isServer: true}
        }
        default:
            return state
    }
}

// master reducer
const masterReducer = (state, actions) => {
    if (actions.type === HYDRATE) {
        return {...state, ...actions.payload}
    } else {
        return combinedReducer(state, actions)
    }
}


// combined all reducers
const combinedReducer = combineReducers({
    homeReducer,
    postReducer,
    aboutReducer,
    productReducer,
    pregnancyReducer,
    pregnancyListReducer,
    parentingReducer,
    parentinglistReducer,
    childBirthReducer,
    babyDevelopmentReducer,
    hospitalBagCheckList,
    guidePrintable,
    pregnancyCalendar,
    contactReducer,
    shopReducer,
    storiesReducer,
    highRiskReducer,
    sleepReducer,
    spectrumReducer,
    searchReducer,
    diaperReducer
})

// main store
export const store = () => configureStore({
    reducer: masterReducer
    // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger)
})

export const wrapper = createWrapper(store) //,{debug: true} -- if need debug
