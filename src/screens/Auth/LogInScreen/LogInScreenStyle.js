import {StyleSheet} from 'react-native'
import Responsive from '../../../helper/Responsive '
import {Colors} from '../../../helper/Colors'
import Fonts from '../../../helper/Fonts'

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    paddingBottom: Responsive.scale(10),
    marginHorizontal: Responsive.scale(20)
  },
  logoViewStyle: {
    padding: Responsive.scale(20),
    paddingTop: Responsive.scale(0),
    alignItems: 'center'
  },
  wlcTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(20),
    color: Colors.black,
    marginTop: Responsive.scale(8),
    marginBottom: Responsive.scale(10)
  },
  infoTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.grayAA
  },
  logoImgStyle: {
    width: Responsive.scale(160),
    height: Responsive.scale(160)
  },
  idView: {
    marginTop: Responsive.verticalScale(60)
  },
  loginBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Responsive.verticalScale(50),
    backgroundColor: Colors.black,
    height: Responsive.verticalScale(40),
    width: '100%',
    borderRadius: Responsive.moderateScale(20)
  },
  loginTxt: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.white
  },
  orTxt: {
    fontFamily: Fonts.medium,
    fontSize: Responsive.moderateScale(14),
    position: 'absolute',
    backgroundColor: Colors.white,
    paddingHorizontal: Responsive.scale(5)
  },
  lineView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Responsive.scale(15),
    height: Responsive.scale(10)
  },
  lineStyle: {
    height: Responsive.scale(1),
    width: '100%',
    backgroundColor: Colors.grayDD
  },
  facebookBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: Responsive.verticalScale(40),
    width: '100%',
    borderRadius: Responsive.moderateScale(20),
    backgroundColor: Colors.blue1e,
    marginBottom: Responsive.scale(10)
  },
  facebookStyle: {
    width: Responsive.scale(15),
    height: Responsive.scale(15),
    tintColor: Colors.white,
    marginRight: Responsive.scale(10)
  },
  loginOptionBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Responsive.scale(10),
    marginBottom: Responsive.scale(10),
    borderRadius: Responsive.moderateScale(20),
    height: Responsive.verticalScale(40),
    borderColor: Colors.grayAA,
    borderWidth: Responsive.moderateScale(1)
  },
  loginOptionTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.gray66
  },
  logoStyle: {
    width: Responsive.scale(15),
    height: Responsive.scale(15),
    tintColor: Colors.black,
    marginRight: Responsive.scale(10)
  }
})

export default styles
