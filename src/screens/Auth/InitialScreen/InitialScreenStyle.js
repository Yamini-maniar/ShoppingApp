import {StyleSheet} from 'react-native'
import Responsive from '../../../helper/Responsive '
import {Colors} from '../../../helper/Colors'
import Fonts from '../../../helper/Fonts'

const styles = StyleSheet.create({
  btnView: {
    width: '100%',
    alignItems: 'center',
    position: 'absolute',
    bottom: Responsive.scale(0),
    marginBottom: Responsive.verticalScale(60)
  },
  logInBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '85%',
    height: Responsive.verticalScale(40),
    borderRadius: Responsive.moderateScale(30),
    backgroundColor: Colors.white,
    marginBottom: Responsive.verticalScale(10)
  },
  logInTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.black
  },
  signUpBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: Colors.white,
    width: '85%',
    height: Responsive.verticalScale(40),
    borderRadius: Responsive.moderateScale(30),
    borderWidth: Responsive.moderateScale(1.5)
  },
  signUpTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.white
  }
})

export default styles
