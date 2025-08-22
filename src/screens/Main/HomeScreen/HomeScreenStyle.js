import {StyleSheet} from 'react-native'
import Responsive from '../../../helper/Responsive '
import Fonts from '../../../helper/Fonts'
import {Colors} from '../../../helper/Colors'

export const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    paddingBottom: Responsive.scale(10)
  },
  headerStyle: {
    paddingHorizontal: Responsive.scale(20)
  },
  scrollStyle: {
    marginHorizontal: Responsive.scale(20)
  },
  headerText: {
    paddingTop: Responsive.verticalScale(14),
    color: Colors.black,
    fontSize: Responsive.moderateScale(25),
    fontFamily: Fonts.bold
  },
  text: {
    fontSize: Responsive.moderateScale(20),
    fontFamily: Fonts.semi_bold,
    color: Colors.gray66
  },
  searchStyle: {
    marginLeft: Responsive.verticalScale(20),
    marginRight: Responsive.scale(10),
    width: Responsive.scale(20),
    height: Responsive.verticalScale(20)
  },
  search: {
    flexDirection: 'row',
    width: Responsive.scale(270),
    height: Responsive.verticalScale(50),
    borderRadius: Responsive.moderateScale(30),
    alignItems: 'center',
    color: Colors.black,
    backgroundColor: Colors.grayF3
  },
  searchView: {
    justifyContent: 'space-between',
    paddingTop: Responsive.verticalScale(20),
    paddingBottom: Responsive.scale(10),
    flexDirection: 'row',
    color: Colors.grayAA,
    fontFamily: Fonts.regular,
    fontSize: Responsive.moderateScale(14)
  },
  settingImg: {
    width: Responsive.scale(50),
    height: Responsive.verticalScale(50)
  },
  newArrivalView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Responsive.verticalScale(23)
  },
  newArrivalTxt: {
    fontFamily: Fonts.extra_bold,
    fontSize: Responsive.moderateScale(20),
    color: Colors.black
  },
  viewAllTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(15),
    color: Colors.gray66
  },
  rootView: {
    flex: 1,
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Responsive.scale(5)
  },
  touchableStyle: {
    position: 'absolute',
    top: Responsive.scale(20),
    right: Responsive.scale(15),
    zIndex: 100,
    padding: Responsive.scale(6),
    borderRadius: Responsive.moderateScale(30),
    backgroundColor: Colors.white
  },
  imgStyle: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.grayDD,
    borderRadius: Responsive.scale(20)
  },
  imgView: {
    width: Responsive.scale(155),
    height: Responsive.scale(170),
    marginVertical: Responsive.verticalScale(8),
    marginTop: Responsive.verticalScale(10),
    backgroundColor: Colors.white
  },
  nameTxt: {
    fontSize: Responsive.moderateScale(16),
    fontFamily: Fonts.bold,
    color: Colors.black,
    textAlign: 'center',
    flexWrap: 'wrap'
  },
  imgContainer: {
    marginRight: Responsive.scale(8)
  },
  subTitleStyle: {
    textAlign: 'center'
  },
  discMainView: {
    marginTop: Responsive.scale(15),
    marginRight: Responsive.scale(15)
  },
  flatImg: {
    borderRadius: Responsive.moderateScale(30),
    width: Responsive.scale(260),
    height: Responsive.verticalScale(160),
    overflow: 'hidden'
  },

  discTxt: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(25),
    color: Colors.black
  },
  offerTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.black,
    marginTop: Responsive.verticalScale(5)
  },
  codeTxt: {
    marginTop: Responsive.verticalScale(5),
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(11),
    color: Colors.gray66
  },
  btnContainer: {
    backgroundColor: Colors.black,
    width: Responsive.scale(70),
    height: Responsive.verticalScale(20),
    marginTop: Responsive.verticalScale(10),
    borderRadius: Responsive.moderateScale(100),
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnText: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(10),
    color: Colors.white
  },
  favImgStyle: {
    width: Responsive.scale(15),
    height: Responsive.scale(15)
  },
  errorView: {
    alignItems: 'center'
  },
  errorMsg: {
    padding: Responsive.scale(20),
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.grayAA
  }
})
