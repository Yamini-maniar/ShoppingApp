import {configureStore} from '@reduxjs/toolkit'
import logger from 'redux-logger'

import ShopProduct from './ShopProduct'
import FavoriteProduct from './FavoriteProduct'

export default configureStore({
  reducer: {
    shopItem: ShopProduct,
    favItem: FavoriteProduct
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    }).concat(logger)
})
