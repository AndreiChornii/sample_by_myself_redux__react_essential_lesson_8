import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    notes: []
}

export const notesSlice = createSlice({
    name: "notesValue",
    initialState,
    reducers: {
        addNote: (state, action) => {
            state.notes.push(action.payload);
        },
        clearNotes: (state) => {
            state.notes = [];
        }
    }
});

export const {addNote, clearNotes} = notesSlice.actions;

export const notesReducer = notesSlice.reducer;