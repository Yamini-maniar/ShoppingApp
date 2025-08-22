import {StyleSheet} from 'react-native'
import Responsive from '../../../helper/Responsive '
import {Colors} from '../../../helper/Colors'
import Fonts from '../../../helper/Fonts'

const styles = StyleSheet.create({
  logoImg: {
    width: Responsive.scale(160),
    height: Responsive.scale(160)
  },
  infoView: {
    marginTop: Responsive.scale(40),
    marginBottom: Responsive.scale(10)
  },
  signupTitleTxt: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(20),
    color: Colors.black,
    marginBottom: Responsive.scale(10)
  },
  infoTxt: {
    fontFamily: Fonts.regular,
    fontSize: Responsive.moderateScale(14),
    color: Colors.black
  },
  signupView: {
    marginTop: Responsive.verticalScale(20)
  },
  checkBoxView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Responsive.scale(20)
  },
  checkBoxClick: {
    width: Responsive.scale(20),
    height: Responsive.scale(20)
  },
  checkBox: {
    width: Responsive.scale(13),
    height: Responsive.scale(13),
    borderColor: Colors.gray88,
    marginRight: Responsive.scale(13),
    borderWidth: Responsive.moderateScale(1)
  },
  termConTxt: {
    fontFamily: Fonts.medium,
    fontSize: Responsive.moderateScale(14),
    color: Colors.grayAA
  },
  signupBtn: {
    marginTop: Responsive.scale(30),
    justifyContent: 'center',
    alignItems: 'center',
    height: Responsive.scale(40),
    backgroundColor: Colors.black,
    borderRadius: Responsive.moderateScale(40)
  },
  signupTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.white
  }
})

export default styles
