import {Alert, Image, ScrollView, Text, TouchableOpacity, View} from 'react-native'
import ImageFile from '../../../components/ImageFile'
import styles from './LogInScreenStyle'
import TextInputView from '../../../components/TextInputView'
import HeaderBar from '../../../components/HeaderBar'
import {useNavigation} from '@react-navigation/native'
import AppContainer from '../../../components/AppContainer'

import {useEffect, useState} from 'react'
import Screen from '../../../helper/Screen'

import {getUser, login} from '../../../firebase/http'
import Storage from '../../../helper/Storage'
import {CommonActions} from '@react-navigation/native'
import {useDispatch, useSelector} from 'react-redux'
import {user} from '../../../store/ShopProduct'
import Loader from '../../../components/Loader'
import {err} from 'react-native-svg'

const LogInScreen = () => {
  const [email, setEmail] = useState('')

  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const {userData} = useSelector((state) => state.shopItem)

  const dispatch = useDispatch()

  const navigation = useNavigation()

  const onPressLogin = async () => {
    const reg = /^\w+([\\.-]?\w+)*@\w+([\\.-]?\w+)*(\.\w{2,3})+$/

    if (!email) {
      Alert.alert('Email', 'Email is require')
      return
    }

    if (!reg.test(email.trim())) {
      Alert.alert('Email', 'Email is not valid')
      return
    }

    if (!password) {
      Alert.alert('Password', 'Password is require')
      return
    }

    setIsLoading(true)
    const response = await login(email, password)

    setIsLoading(false)

    if (response?.status === 200) {
      const userInfo = response?.data

      dispatch(user(userInfo))
      Storage.setData(userInfo)
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{name: Screen.ManageCart}]
        })
      )
    } else {
      let errorMsg = response?.data?.error?.message

      if (errorMsg === 'INVALID_LOGIN_CREDENTIALS') {
        errorMsg = 'Invalid Login Credentials'
      }

      Alert.alert('Login Failed', errorMsg)
      // return false
    }
  }

  const logoView = () => {
    return (
      <>
        <View style={styles.logoViewStyle}>
          <Image source={ImageFile.logoImg} style={styles.logoImgStyle} resizeMode={'contain'} />
        </View>
        <Text style={styles.wlcTxt}>{'Welcome!'}</Text>
        <Text style={styles.infoTxt}>{'please login or sign up to continue our app'}</Text>
      </>
    )
  }
  const loginInfo = () => {
    return (
      <>
        <View style={styles.idView}>
          <TextInputView
            title={'Email'}
            isTextChecked={true}
            autoCapitalize="none"
            placeholder={'email'}
            onChangeText={(value) => setEmail(value)}
            value={email}
          />
          <TextInputView
            title={'Password'}
            autoCapitalize="none"
            isPasswordProtection={true}
            placeholder={'password'}
            onChangeText={setPassword}
            value={password}
          />
        </View>
        <TouchableOpacity style={styles.loginBtn} onPress={onPressLogin}>
          <Text style={styles.loginTxt}>{'Login'}</Text>
        </TouchableOpacity>
      </>
    )
  }

  const loginOptions = () => {
    return (
      <>
        <TouchableOpacity style={styles.facebookBtn}>
          <Image
            source={ImageFile.facebookImg}
            resizeMode={'contain'}
            style={styles.facebookStyle}
          />
          <Text style={styles.loginTxt}>{'Continue with Facebook'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.loginOptionBtn}>
          <Image source={ImageFile.googleImg} resizeMode={'contain'} style={styles.logoStyle} />
          <Text style={styles.loginOptionTxt}>{'Continue with Google'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.loginOptionBtn}>
          <Image source={ImageFile.appleImg} resizeMode={'contain'} style={styles.logoStyle} />
          <Text style={styles.loginOptionTxt}>{'Continue with apple'}</Text>
        </TouchableOpacity>
      </>
    )
  }
  return (
    <>
      <AppContainer>
        <HeaderBar isShowBack={true} />

        <ScrollView
          automaticallyAdjustContentInsets={true}
          automaticallyAdjustKeyboardInsets={true}
        >
          <View style={styles.rootContainer}>
            {logoView()}
            {loginInfo()}
            <View style={styles.lineView}>
              <View style={styles.lineStyle} />
              <Text style={styles.orTxt}>{'or'}</Text>
            </View>
            {loginOptions()}
          </View>
        </ScrollView>
        <Loader isLoading={isLoading} />
      </AppContainer>
    </>
  )
}

export default LogInScreen
