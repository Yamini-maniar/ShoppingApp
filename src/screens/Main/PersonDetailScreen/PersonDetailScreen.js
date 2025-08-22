import {Image, ScrollView, Switch, Text, TextInput, TouchableOpacity, View} from 'react-native'
import ImageFile from '../../../components/ImageFile'
import styles from './PersonDetailScreenStyle'
import {useState} from 'react'
import HeaderBar from '../../../components/HeaderBar'
import {useNavigation} from '@react-navigation/native'
import {Colors} from '../../../helper/Colors'
import AppContainer from '../../../components/AppContainer'
import Screen from '../../../helper/Screen'
import {CommonActions} from '@react-navigation/native'
import Const from '../../../helper/Const'
import Storage from '../../../helper/Storage'

const PersonDetailScreen = () => {
  const navigation = useNavigation()

  const [isMale, setIsMale] = useState(false)
  const [isEnableNotification, setIsEnableNotification] = useState(false)
  const [isDarkMood, setIsDarkMood] = useState(false)
  const onToggleSwitch = () => {
    setIsEnableNotification((previousState) => !previousState)
  }

  const renderDarkMood = () => {
    setIsDarkMood((darkMoodOn) => !darkMoodOn)
  }

  const userImgView = () => {
    return (
      <View style={styles.firstImgView}>
        <Image source={ImageFile.personImg} resizeMode="contain" style={styles.userStyle} />
        <TouchableOpacity style={styles.editImgView}>
          <Image source={ImageFile.editImg} resizeMode="contain" style={styles.editImgStyle} />
        </TouchableOpacity>
        <Text style={styles.uploadImg}>Upload Image</Text>
      </View>
    )
  }

  const genderView = () => {
    return (
      <View style={styles.commonView}>
        <Text style={styles.titleStyle}>Gender</Text>
        <View style={styles.genderView}>
          <TouchableOpacity
            style={[styles.genderStyle, isMale && styles.activeBtn]}
            onPress={() => setIsMale(true)}
          >
            <Image
              source={isMale ? ImageFile.circleFillImg : ImageFile.circleImg}
              resizeMode="contain"
              style={[styles.circleStyle, isMale && styles.imgTintStyle]}
            />
            <Text style={styles.genderTxt}>Male</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.genderStyle, !isMale && styles.activeBtn]}
            onPress={() => setIsMale(false)}
          >
            <Image
              source={!isMale ? ImageFile.circleFillImg : ImageFile.circleImg}
              style={[styles.circleStyle, !isMale && styles.imgTintStyle]}
              resizeMode="contain"
            />
            <Text style={styles.genderTxt}>Female</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  const languageView = () => {
    return (
      <TouchableOpacity style={styles.mainView}>
        <View style={styles.lanView}>
          <View style={styles.backImgStyle}>
            <Image source={ImageFile.languageImg} style={styles.imgStyle} resizeMode="contain" />
          </View>
          <Text style={styles.settingTxtStyle}>Language</Text>
        </View>
        <View style={styles.cmStyle}>
          <Text style={styles.lanTxt}>English</Text>
          <Image source={ImageFile.forwardImg} style={styles.nextStyle} resizeMode="contain" />
        </View>
      </TouchableOpacity>
    )
  }

  const notificationToggle = () => {
    return (
      <View style={styles.notifyView}>
        <View style={styles.notifyStyle}>
          <View style={styles.backImgStyle}>
            <Image source={ImageFile.notifyImg} resizeMode="contain" style={styles.imgStyle} />
          </View>
          <Text style={styles.settingTxtStyle}>Notification</Text>
        </View>
        <View style={styles.toggleStyle}>
          <Switch
            trackColor={{false: Colors.white, true: Colors.black}}
            thumbColor={isEnableNotification ? Colors.white : Colors.black}
            onValueChange={onToggleSwitch}
            value={isEnableNotification}
            style={styles.switchStyle}
          />
        </View>
      </View>
    )
  }

  const darkMoodToggle = () => {
    return (
      <View style={styles.notifyView}>
        <View style={styles.notifyStyle}>
          <View style={styles.backImgStyle}>
            <Image source={ImageFile.darkModeImg} resizeMode="contain" style={styles.imgStyle} />
          </View>
          <Text style={styles.settingTxtStyle}>Dark Mood</Text>
        </View>

        <View style={styles.toggleStyle}>
          <Text style={styles.moodStyle}>off</Text>
          <Switch
            trackColor={{false: Colors.white, true: Colors.black}}
            thumbColor={isDarkMood ? Colors.white : Colors.black}
            onValueChange={renderDarkMood}
            value={isDarkMood}
            style={styles.switchStyle}
          />
        </View>
      </View>
    )
  }

  const helpCenterView = () => {
    return (
      <TouchableOpacity style={styles.mainView}>
        <View style={styles.lanView}>
          <View style={styles.backImgStyle}>
            <Image source={ImageFile.helpCenter} resizeMode="contain" style={styles.imgStyle} />
          </View>
          <Text style={styles.settingTxtStyle}>Help Center</Text>
        </View>
        <View>
          <Image source={ImageFile.forwardImg} resizeMode="contain" style={styles.editImgStyle} />
        </View>
      </TouchableOpacity>
    )
  }

  const onPressLogout = async () => {
    await Storage.removeData()
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: Screen.Auth}]
      })
    )
  }
  const logOutBtn = () => {
    return (
      <TouchableOpacity style={styles.logOutBtn} onPress={onPressLogout}>
        <View style={styles.cmStyle}>
          <Image source={ImageFile.logOutImg} resizeMode="contain" style={styles.logoutImg} />
          <Text style={styles.logOutTxt}>Log Out</Text>
        </View>
      </TouchableOpacity>
    )
  }
  return (
    <>
      <AppContainer>
        <View style={styles.headerBack}>
          <HeaderBar isShowBack={true} />
        </View>
        <ScrollView
          automaticallyAdjustKeyboardInsets={true}
          automaticallyAdjustContentInsets={true}
        >
          <View style={styles.rootView}>
            {userImgView()}
            <View style={styles.secondView}>
              <View style={styles.commonView}>
                <Text style={styles.titleStyle}>Name</Text>
                <TextInput style={styles.textInputStyle} />
              </View>
              {genderView()}
              <View style={styles.commonView}>
                <Text style={styles.titleStyle}>Age</Text>
                <TextInput style={styles.textInputStyle} />
              </View>

              <View style={styles.commonView}>
                <Text style={styles.titleStyle}>Email</Text>
                <TextInput style={styles.textInputStyle} />
              </View>
            </View>
            <Text style={styles.settingTxt}>Settings</Text>

            <View style={styles.thirdView}>
              {languageView()}
              {notificationToggle()}
              {darkMoodToggle()}
              {helpCenterView()}
            </View>
            {logOutBtn()}
          </View>
        </ScrollView>
      </AppContainer>
    </>
  )
}

export default PersonDetailScreen
