import axios from 'axios'
import {Alert} from 'react-native'
import APICall from './APICall'
import Const from '../helper/Const'

const DB_URL = 'https://shopping-site-data-default-rtdb.firebaseio.com'

const userId = Const?.userData?.id

const token = Const?.userData?.idToken

const authentication = async (mode, email, password) => {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:${mode}?key=${API_KEY}`

  const response = await axios.post(url, {
    email: email,
    password: password,
    returnSecureToken: true
  })

  return response
}
const API_KEY = 'AIzaSyAQCrPUCk815ivO8TLA7-k-MBm1YV6hNvI'

const signup = async (username, email, password) => {
  // try {
  //   const url = DB_URL + '/auth.json'

  // const response = await axios.post(DB_URLl + '/auth.json', signupData)
  //   const response = await axios.post(url, signupData)
  //   const id = response?.data?.name

  //   if (response?.status === 200) {
  //     const userData = {id: id, userName: signupData?.userName, email: signupData?.email}

  //     const userResponse = await axios.put(DB_URL + `/user/${id}.json`, userData)
  //     if (userResponse?.status === 200) {
  //       return true
  //     } else {
  //       Alert.alert('Error', 'Something is wrong')
  //       return false
  //     }
  //   } else {
  //     Alert.alert('Error', 'Something is wrong')
  //     return false
  //   }
  // } catch (error) {
  //   Alert.alert('Error', error?.message || 'Something went wrong please try again later')
  // }

  try {
    const auth = await authentication('signUp', email, password)

    if (auth?.status === 200) {
      const userData = {id: auth?.data?.localId, userName: username, email: email}

      const userResponse = await axios.put(DB_URL + `/user/${auth?.data?.localId}.json`, userData)
      return userResponse
    }
    return auth
  } catch (error) {
    return error?.response
  }
}

const getAuth = async () => {
  try {
    const response = await axios.get(DB_URL + '/auth.json')

    if (response.status === 200) {
      const objData = response?.data || {}
      const authData = Object.keys(objData).map((key) => {
        return {
          id: key,
          ...objData[key]
        }
      })

      return authData
    }
  } catch (error) {
    Alert.alert('Error', error?.message || 'Something went wrong please try again later')
  }
}

const getUser = async (id) => {
  const response = await axios.get(DB_URL + `/user/${id}.json`)

  return response
}

const login = async (email, password) => {
  // const data = await getAuth()

  // const selectedData = data.find((item) => item?.email === email)

  // if (!selectedData) {
  //   Alert.alert('Login', 'Please check email or password')
  //   return false
  // }

  // if (selectedData?.pass !== password) {
  //   Alert.alert('Login', 'Please check password')
  //   return false
  // } else {
  //   const userDataResponse = await getUser(selectedData?.id)

  //   return userDataResponse
  // }

  try {
    const loginUser = await authentication('signInWithPassword', email, password)

    if (loginUser.status === 200) {
      const userResponse = await getUser(loginUser?.data?.localId)
      return userResponse
    }
    return loginUser
  } catch (error) {
    return error?.response
  }
}

// const fetchProduct = async (cartData) => {
//   const response = await axios.post(DB_URL + '/cart.json', cartData)

// }

const getAllProduct = () => {
  return new Promise(async (resolve, reject) => {
    const endPoint = `/product.json?auth=${token}`

    APICall('get', null, endPoint)
      .then(async (response) => {
        if (response.status === 200) {
          const objData = response?.data || {}

          const shopData = []
          let favData = {}
          let cartData = {}

          const favEndPoint = `/favorite/${userId}.json?auth=${token}`

          const cartEndPoint = `/cart/${userId}.json?auth=${token}`

          const apiCallList = [
            APICall('get', null, favEndPoint),
            APICall('get', null, cartEndPoint)
          ]

          Promise.all(apiCallList).then((response) => {
            if (response[0]?.status === 200 && response[0]?.data) {
              favData = response[0]?.data
            }

            if (response[1]?.status === 200 && response[1]?.data) {
              cartData = response[1]?.data
            }

            Object.keys(objData).map((key) => {
              const itemData = objData[key]

              if (itemData?.id) {
                const findFavItem = favData[itemData?.id]

                const findCartItem = cartData[itemData?.id]

                itemData.isFav = findFavItem?.id ? true : false
                itemData.isCart = findCartItem?.id ? true : false
                itemData.cartInfo = findCartItem?.id ? findCartItem : null
                shopData.push(itemData)
              }
            })

            resolve(shopData)
          })
        }
      })
      .catch((error) => {
        reject('Something want wrong')
      })
  })
}

const getDiscount = async () => {
  return new Promise((resolve, reject) => {
    const endPoint = `/discount.json?auth=${token}`

    APICall('get', null, endPoint)
      .then((response) => {
        if (response.status === 200) {
          const discountData = Object.values(response?.data || {})
          resolve(discountData)
        }
      })
      .catch((error) => {
        reject('Something want wrong')
      })
  })
}

const addCartData = async (cartData) => {
  // const response = await axios.put(DB_URL + `/cart/${id}/${cartData?.id}.json`, cartData)

  return new Promise(async (resolve, reject) => {
    const addPoint = `/cart/${userId}/${cartData.id}.json?auth=${token}`

    APICall('put', cartData, addPoint)
      .then((response) => {
        if (response?.status === 200) {
          resolve(true)
        } else {
          resolve(false)
        }
      })
      .catch((error) => {
        reject('Something want wrong')
      })
  })
}

const removeProduct = (productId) => {
  return new Promise(async (resolve, reject) => {
    const removePoint = `/cart/${userId}/${productId}.json?auth=${token}`

    APICall('delete', null, removePoint)
      .then((response) => {
        if (response?.status === 200) {
          resolve(true)
        } else {
          resolve(false)
        }
      })
      .catch((error) => {
        reject('Something want wrong')
      })
  })
}

const getProduct = (productId) => {
  return new Promise((resolve, reject) => {
    const endPoint = `/product/${productId}.json?auth=` + token

    APICall('get', null, endPoint)
      .then(async (response) => {
        const productData = response?.data

        if (response?.status === 200) {
          // const cartEndPoint = `/cart/${userId}/${productId}.json`

          // const cartResponse = await APICall('get', null, cartEndPoint)
          // if (cartResponse.status === 200 && cartResponse?.data) {
          //   productData.isCart = true
          //   productData.cartInfo = cartResponse?.data
          // }

          let favData = null
          let cartData = null
          const favPoint = `/favorite/${userId}/${productId}.json?auth=` + token

          const cartPoint = `/cart/${userId}/${productId}.json?auth=` + token

          const apiCallList = [APICall('get', null, favPoint), APICall('get', null, cartPoint)]

          Promise.all(apiCallList).then((response) => {
            if (response[0]?.status === 200 && response[0]?.data) {
              favData = response[0]?.data
            }

            if (response[1]?.status === 200 && response[1]?.data) {
              cartData = response[1]?.data
            }

            if (productData?.id) {
              productData.isFav = favData?.id ? true : false
              productData.isCart = cartData?.id ? true : false
              productData.cartInfo = cartData?.id ? cartData : null
            }

            resolve(productData)
          })
        } else {
          resolve(null)
        }
      })
      .catch((error) => {
        reject('Something want wrong')
      })
  })
}

const updateData = async (update) => {
  return new Promise((resolve, reject) => {
    const endPoint = `/cart/${userId}/${update?.id}.json?auth=` + token
    APICall('put', update, endPoint)
      .then((response) => {
        if (response.status === 200) {
          resolve(true)
        } else {
          resolve(false)
        }
      })
      .catch((error) => {
        reject('Something want wrong')
      })
  })
}

const getCartProduct = () => {
  return new Promise((resolve, reject) => {
    const endPoint = `/cart/${userId}.json?auth=` + token

    APICall('get', null, endPoint)
      .then(async (response) => {
        if (response.status === 200) {
          const productEndPoint = `/product.json?auth=` + token

          const productList = await APICall('get', null, productEndPoint)

          const cartArray = Object.values(response?.data || {})

          const productData = productList?.data

          const cartList = []
          if (productList.status === 200) {
            cartArray.map((item) => {
              const findProduct = productData[item?.id]

              if (findProduct?.id) {
                findProduct.isCart = true

                findProduct.cartInfo = item

                cartList.push(findProduct)
              }
            })
          }
          resolve(cartList)
        } else {
          resolve([])
        }
      })
      .catch((error) => {
        reject('Something want wrong')
      })
  })
}

const addFavorite = (item) => {
  return new Promise(async (resolve, reject) => {
    const updateFavorite = {
      id: item?.id,
      description: item?.description,
      name: item?.name,
      subTitle: item?.subTitle,
      price: item?.price,
      img: item?.img,
      isCart: item?.isCart,
      isFav: true,
      cartInfo: item?.cartInfo,
      color: item?.color,
      size: item?.size,
      qty: item?.qty
    }

    const favEndPoint = `/favorite/${userId}/${item?.id}.json?auth=${token}`
    console.log('userId', userId)
    // const addPoint = `/cart/${userId}/${cartData.id}.json`

    APICall('put', updateFavorite, favEndPoint)
      .then((response) => {
        if (response?.status === 200) {
          resolve(true)
        } else {
          resolve(false)
        }
      })
      .catch((error) => {
        reject('Something want wrong')
      })
  })
}

const removeFavorite = (favId) => {
  return new Promise(async (resolve, reject) => {
    const removeFavPoint = `/favorite/${userId}/${favId}.json?auth=${token}`
    APICall('delete', null, removeFavPoint)
      .then((response) => {
        if (response.status === 200) {
          resolve(true)
        } else {
          resolve(false)
        }
      })
      .catch((error) => {
        reject('Something want wrong')
      })
  })
}

const getFavData = () => {
  return new Promise((resolve, reject) => {
    const favEndPoint = `/favorite/${userId}.json?auth=${token}`

    APICall('get', null, favEndPoint)
      .then(async (response) => {
        const cartEndPoint = `/cart/${userId}.json?auth=${token}`
        if (response.status === 200) {
          const dataList = []

          const cartResponse = await APICall('get', null, cartEndPoint)

          const cartData = cartResponse?.data
          const favData = response?.data || {}

          Object.keys(favData).map((key) => {
            let itemList = favData[key]

            if (itemList?.id && cartData) {
              const findCartData = cartData[itemList?.id]
              itemList.isCart = findCartData?.id ? true : false
              itemList.cartInfo = findCartData
            }
            dataList.push(itemList)
          })
          resolve(dataList)
        }
      })
      .catch((error) => {
        reject('Something want wrong')
      })
  })
}
export {
  signup,
  login,
  getAuth,
  getAllProduct,
  getDiscount,
  getUser,
  addCartData,
  getProduct,
  removeProduct,
  updateData,
  getCartProduct,
  addFavorite,
  removeFavorite,
  getFavData
}
