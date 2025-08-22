import Store from './store/Store'
import AppNavigation from './router/AppNavigation'
import {useEffect, useState} from 'react'
import Storage from './helper/Storage'
import Const from './helper/Const'
import {ActivityIndicator, View} from 'react-native'
import {Colors} from './helper/Colors'
import CommonStyle from './helper/CommonStyle'
import {useDispatch, useSelector} from 'react-redux'
import {user} from './store/ShopProduct'

const StartComponent = () => {
  const [isLoading, setIsLoading] = useState(true)

  const {userData} = useSelector((state) => state.shopItem)

  const dispatch = useDispatch()

  useEffect(() => {
    checkLogin()
  }, [])

  const checkLogin = async () => {
    const loginData = await Storage.getData()

    if (loginData) {
      Const.isLogin = true
      Const.userData = loginData
      dispatch(user(loginData))
    }
    setIsLoading(false)
  }

  return (
    <View style={CommonStyle.flex}>
      {isLoading ? (
        <ActivityIndicator size="large" color={Colors.black} style={CommonStyle.flex} />
      ) : (
        <AppNavigation />
      )}
    </View>
  )
}
export default StartComponent
