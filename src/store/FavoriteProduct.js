import {createSlice} from '@reduxjs/toolkit'

const FavoriteProduct = createSlice({
  name: 'Favorite',
  initialState: {
    favoriteProduct: {}
  },
  reducers: {
    addFavorite: (state, action) => {
      state.favoriteProduct = {
        ...state.favoriteProduct,
        [action.payload.item.id]: action.payload.item
      }
    },
    removeFavorite: (state, action) => {
      const clown = JSON.parse(JSON.stringify(state.favoriteProduct))

      delete clown[action.payload]
      state.favoriteProduct = clown
    }
  }
})

export const {addFavorite, removeFavorite} = FavoriteProduct.actions

export default FavoriteProduct.reducer
