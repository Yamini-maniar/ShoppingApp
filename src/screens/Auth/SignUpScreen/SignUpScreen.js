import {Image, ScrollView, Text, TouchableOpacity, View, Alert} from 'react-native'
import ImageFile from '../../../components/ImageFile'
import styles from './SignUpScreenStyle'
import TextInputView from '../../../components/TextInputView'
import {useNavigation} from '@react-navigation/native'
import HeaderBar from '../../../components/HeaderBar'
import AppContainer from '../../../components/AppContainer'
import {useState} from 'react'

import {signup} from '../../../firebase/http'
import CheckBox from '@react-native-community/checkbox'
import Screen from '../../../helper/Screen'
import CommonStyle from '../../../helper/CommonStyle'
import Loader from '../../../components/Loader'

const SignupScreen = () => {
  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState(null)
  const [password, setPassword] = useState('')

  const [confirmPassword, setConfirmPassword] = useState('')
  const [toggleCheckBox, setToggleCheckBox] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const navigation = useNavigation()

  const onPressSignup = async () => {
    if (userName === '') {
      Alert.alert('User Name', 'User name is require')
      return
    }

    const reg = /^\w+([\\.-]?\w+)*@\w+([\\.-]?\w+)*(\.\w{2,3})+$/
    if (!email?.trim()) {
      Alert.alert('Email', 'Email is require')
      return
    }

    if (!reg.test(email.trim())) {
      Alert.alert('Email', 'Email is not valid')

      return
    }

    if (password === '') {
      Alert.alert('Password', 'Password is require')
      return
    }

    if (confirmPassword === '') {
      Alert.alert('Confirm password', 'Password is require')
      return
    }

    if (confirmPassword !== password) {
      Alert.alert('Confirm password', 'Confirm password is invalid')
      return
    }

    if (!toggleCheckBox) {
      Alert.alert('T&C', 'Please check checkbox')
      return
    }

    setIsLoading(true)
    const response = await signup(userName, email, password)

    setIsLoading(false)
    if (response?.status === 200) {
      navigation.push(Screen.LoginScreen)
    } else {
      let error = response?.data?.error?.message
      if (error === 'EMAIL_EXISTS') {
        error = 'Email Exists'
      }

      Alert.alert('Signup Failed', error)
    }
  }
  const logoView = () => {
    return (
      <>
        <View style={CommonStyle.centerItem}>
          <Image source={ImageFile.logoImg} resizeMode={'contain'} style={styles.logoImg} />
        </View>
        <View style={styles.infoView}>
          <Text style={styles.signupTitleTxt}>{'Sign Up'}</Text>
          <Text style={styles.infoTxt}>{'Create an new account'}</Text>
        </View>
      </>
    )
  }

  const signupInfo = () => {
    return (
      <>
        <View>
          <TextInputView
            title={'User Name'}
            placeholder={'username'}
            autoCapitalize="none"
            isTextChecked={true}
            onChangeText={(name) => setUserName(name)}
            value={userName}
          />
        </View>
        <View style={styles.signupView}>
          <TextInputView
            title={'Email'}
            autoCapitalize="none"
            placeholder={'email'}
            value={email}
            onChangeText={(email) => setEmail(email)}
          />
        </View>
        <View style={styles.signupView}>
          <TextInputView
            title={'Password'}
            autoCapitalize="none"
            isPasswordProtection={true}
            value={password}
            onChangeText={(password) => setPassword(password)}
            placeholder={'password'}
          />
        </View>
        <View style={styles.signupView}>
          <TextInputView
            title={'Confirm Password'}
            autoCapitalize="none"
            isPasswordProtection={true}
            placeholder={'confirm password'}
            value={confirmPassword}
            onChangeText={(password) => setConfirmPassword(password)}
          />
        </View>
      </>
    )
  }

  const termsCheck = () => {
    return (
      <>
        <View style={styles.checkBoxView}>
          <CheckBox
            value={toggleCheckBox}
            onValueChange={(newValue) => setToggleCheckBox(newValue)}
            style={styles.checkBox}
            boxType="square"
          />
          <Text style={styles.termConTxt}>
            {'By creating an account you have to agree with our term & conditions'}
          </Text>
        </View>
        <TouchableOpacity style={styles.signupBtn} onPress={onPressSignup}>
          <Text style={styles.signupTxt}>{'Sign Up'}</Text>
        </TouchableOpacity>
      </>
    )
  }
  return (
    <>
      <AppContainer>
        <HeaderBar isShowBack={true} />

        <ScrollView
          style={styles.scView}
          automaticallyAdjustKeyboardInsets={true}
          automaticallyAdjustContentInsets={true}
        >
          <View style={[CommonStyle.flex, CommonStyle.paddingStyle]}>
            {logoView()}
            {signupInfo()}
            {termsCheck()}
          </View>
        </ScrollView>
        <Loader />
      </AppContainer>
    </>
  )
}

export default SignupScreen
