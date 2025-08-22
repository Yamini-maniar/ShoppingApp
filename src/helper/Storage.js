import Const from './Const'
import AsyncStorage from '@react-native-async-storage/async-storage'

const setData = async (userData) => {
  try {
    const jsonValue = JSON.stringify(userData)

    Const.isLogin = true
    Const.userData = userData
    await AsyncStorage.setItem(Const.storageKey?.login, jsonValue)
  } catch (e) {
    console.log('Something is wrong')
    // saving error
  }
}

const getData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(Const.storageKey.login)
    return jsonValue != null ? JSON.parse(jsonValue) : null
  } catch (e) {
    console.log('Their is something wrong in get data')
    // error reading value
  }
}

const removeData = async () => {
  try {
    await AsyncStorage.removeItem(Const.storageKey.login)
  } catch (e) {
    console.log('Their is some issue ')
  }
}
const Storage = {setData, getData, removeData}

export default Storage
