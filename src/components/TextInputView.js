import {Image, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native'
import Responsive from '../helper/Responsive '
import Fonts from '../helper/Fonts'
import {Colors} from '../helper/Colors'
import ImageFile from './ImageFile'
import {useState} from 'react'

const TextInputView = (props) => {
  const {title, isPasswordProtection, isTextChecked, onChangeText, value} = props

  const [showPassword, setShowPassword] = useState(false)

  const onPressPassword = () => {
    setShowPassword(!showPassword)
  }

  return (
    <View style={styles.rootView}>
      <Text style={styles.nameStyle}>{title}</Text>
      <View style={styles.mainView}>
        <TextInput
          style={styles.textInputStyle}
          {...props}
          secureTextEntry={showPassword}
          onChangeText={onChangeText}
          value={value}
        />
        {!isPasswordProtection && value && (
          <Image source={ImageFile.checkedImg} resizeMode="contain" style={styles.checkImg} />
        )}
        {isPasswordProtection && (
          <TouchableOpacity style={styles.onClickShowPassword} onPress={onPressPassword}>
            <Image
              source={showPassword ? ImageFile.passwordHidden : ImageFile.passwordShow}
              resizeMode="contain"
              style={styles.imgStyle}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}

export default TextInputView

const styles = StyleSheet.create({
  rootView: {
    paddingTop: Responsive.scale(10)
  },
  mainView: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    borderBottomWidth: Responsive.moderateScale(1),
    borderColor: Colors.gray88
  },
  nameStyle: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.black
  },
  textInputStyle: {
    flex: 1,
    padding: Responsive.scale(3),
    borderColor: Colors.grayDD,
    color: Colors.black
  },
  imgStyle: {
    width: Responsive.scale(20),
    height: Responsive.scale(20)
  },
  onClickShowPassword: {
    width: Responsive.scale(30),
    height: Responsive.scale(30),
    justifyContent: 'center',
    alignItems: 'center'
  },

  checkImg: {
    margin: Responsive.scale(5),
    width: Responsive.scale(15),
    height: Responsive.scale(15)
  }
})
