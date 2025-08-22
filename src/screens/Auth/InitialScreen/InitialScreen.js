import {ImageBackground, StatusBar, Text, TouchableOpacity, View} from 'react-native'
import ImageFile from '../../../components/ImageFile'
import Screen from '../../../helper/Screen'
import styles from './InitialScreenStyle'
import {useNavigation} from '@react-navigation/native'
import CommonStyle from '../../../helper/CommonStyle'
import AppContainer from '../../../components/AppContainer'
import {useState} from 'react'
import Loader from '../../../components/Loader'

const InitialScreen = () => {
  const navigation = useNavigation()

  const onPressLogin = () => {
    navigation.push(Screen.LoginScreen)
  }

  const onPressSignup = () => {
    navigation.push(Screen.SignupScreen)
  }
  return (
    <AppContainer isHeaderShow={false} isBottomShow={false}>
      <StatusBar barStyle={'light-content'} />
      <View style={CommonStyle.flex}>
        <ImageBackground source={ImageFile.loginScreenImg} style={CommonStyle.flex}>
          <View style={styles.btnView}>
            <TouchableOpacity style={styles.logInBtn} onPress={onPressLogin}>
              <Text style={styles.logInTxt}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.signUpBtn} onPress={onPressSignup}>
              <Text style={styles.signUpTxt}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>
    </AppContainer>
  )
}

export default InitialScreen
