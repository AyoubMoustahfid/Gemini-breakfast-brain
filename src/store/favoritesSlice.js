// store/favoritesSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  recipes: [],
  showNewRecipeBadge: false,
  badgeCount: 0,
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      const exists = state.recipes.find(
        (r) => r.title === action.payload.title
      );
      if (!exists) {
        state.recipes.push(action.payload);
        state.showNewRecipeBadge = true;
        state.badgeCount += 1;
      }
    },
    removeFavorite: (state, action) => {
      state.recipes = state.recipes.filter(
        (r) => r.title !== action.payload.title
      );
    },
    hideBadge: (state) => {
      state.showNewRecipeBadge = false;
      state.badgeCount = 0;
    },
  },
});

export const { addFavorite, removeFavorite, hideBadge } = favoritesSlice.actions;
export default favoritesSlice.reducer;