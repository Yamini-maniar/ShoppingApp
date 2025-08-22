import {StyleSheet} from 'react-native'
import Responsive from '../../../helper/Responsive '
import {Colors} from '../../../helper/Colors'
import Fonts from '../../../helper/Fonts'

const styles = StyleSheet.create({
  headerBack: {
    paddingTop: Responsive.scale(5)
  },
  rootView: {
    paddingHorizontal: Responsive.scale(20)
  },
  firstImgView: {
    alignItems: 'center',
    marginTop: Responsive.scale(20)
  },
  secondView: {
    justifyContent: 'space-between',
    marginTop: Responsive.scale(10)
  },
  commonView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Responsive.scale(8)
  },
  userStyle: {
    borderRadius: Responsive.moderateScale(18),
    width: Responsive.scale(80),
    height: Responsive.scale(80)
  },
  editImgView: {
    padding: Responsive.scale(5),
    backgroundColor: Colors.white,
    borderRadius: Responsive.moderateScale(9),
    position: 'absolute',
    top: Responsive.verticalScale(64),
    right: Responsive.scale(120),
    shadowColor: Colors.black,
    shadowOpacity: 0.25,
    shadowOffset: {width: 0, height: 5},
    shadowRadius: 5
  },
  editImgStyle: {
    width: Responsive.scale(15),
    height: Responsive.scale(15)
  },
  uploadImg: {
    marginTop: Responsive.scale(15),
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.black
  },
  titleStyle: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.grayAA
  },
  textInputStyle: {
    width: Responsive.scale(220),
    height: Responsive.scale(35),
    borderBottomWidth: Responsive.moderateScale(2),
    borderColor: Colors.grayDD
  },
  circleStyle: {
    width: Responsive.scale(13),
    height: Responsive.scale(13),
    borderColor: Colors.gray66,
    marginRight: Responsive.scale(10)
  },
  genderStyle: {
    padding: Responsive.scale(10),
    flexDirection: 'row',
    marginTop: Responsive.scale(10),
    alignItems: 'center',
    borderWidth: Responsive.moderateScale(1),
    borderRadius: Responsive.moderateScale(10),
    borderColor: Colors.grayAA,
    marginRight: Responsive.scale(10)
  },
  genderTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.grayAA
  },
  genderView: {
    flex: 1,
    flexDirection: 'row',
    marginLeft: Responsive.scale(58)
  },
  settingTxt: {
    marginTop: Responsive.scale(30),
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(18)
  },
  imgStyle: {
    width: Responsive.scale(20),
    height: Responsive.scale(20)
  },
  thirdView: {
    borderWidth: Responsive.moderateScale(2),
    borderRadius: Responsive.moderateScale(25),
    borderColor: Colors.grayAA,
    paddingTop: Responsive.scale(20),
    paddingLeft: Responsive.scale(20),
    paddingRight: Responsive.scale(20),
    paddingBottom: Responsive.scale(15),
    marginTop: Responsive.scale(15),
    marginBottom: Responsive.scale(20)
  },
  settingTxtStyle: {
    marginLeft: Responsive.scale(10),
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.black
  },
  backImgStyle: {
    padding: Responsive.scale(8),
    backgroundColor: Colors.grayDD,
    borderRadius: Responsive.moderateScale(8)
  },
  lanTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.grayAA,
    marginRight: Responsive.scale(10)
  },
  nextStyle: {
    width: Responsive.scale(15),
    height: Responsive.scale(15)
  },
  lanView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  mainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Responsive.scale(10)
  },
  toggleStyle: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  notifyView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Responsive.scale(10)
  },
  notifyStyle: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  moodStyle: {
    fontFamily: Fonts.medium,
    fontSize: Responsive.moderateScale(14),
    color: Colors.grayAA,
    marginRight: Responsive.scale(10)
  },
  logOutBtn: {
    height: Responsive.scale(40),
    width: '100%',
    backgroundColor: Colors.black,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Responsive.moderateScale(10)
  },
  logOutTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.white
  },
  logoutImg: {
    width: Responsive.scale(20),
    height: Responsive.scale(20),
    tintColor: Colors.white,
    marginRight: Responsive.scale(8)
  },
  cmStyle: {
    flexDirection: 'row'
  },
  switchStyle: {
    transform: [{scaleX: 0.7}, {scaleY: 0.7}]
  },

  activeBtn: {
    backgroundColor: Colors.black
  },
  imgTintStyle: {
    tintColor: Colors.white
  }
})

export default styles
