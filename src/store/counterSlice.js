import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    count: 0
}

export const counterSlice = createSlice({
    name: "counterValue",
    initialState,
    reducers: {
        increment: (state) => {
            state.count += 1;
        },
        decrement: (state) => {
            state.count -= 1;
        },
        reload: (state) => {
            state.count = 0;
        },
        addValue: (state, action) => {
            state.count += action.payload;
        },
        subValue: (state, action) => {
            state.count -= action.payload;
        },
        mulValue: (state, action) => {
            state.count *= action.payload;
        },
        divValue: (state, action) => {
            state.count /= action.payload;
        },
        squareValue: (state, action) => {
            state.count = Math.pow(state.count, 2); 
        }
    }
});


export const {increment, decrement, reload, addValue, subValue, mulValue, divValue, squareValue} = counterSlice.actions;

export const counterReducer = counterSlice.reducer;
