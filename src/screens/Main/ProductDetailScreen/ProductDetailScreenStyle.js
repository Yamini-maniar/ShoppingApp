import {StyleSheet} from 'react-native'
import Responsive from '../../../helper/Responsive '
import Fonts from '../../../helper/Fonts'
import {Colors} from '../../../helper/Colors'

export const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Colors.grayDD
  },

  mainView: {
    backgroundColor: 'white',
    borderTopLeftRadius: Responsive.scale(30),
    borderTopRightRadius: Responsive.scale(30)
  },
  detailView: {
    marginTop: Responsive.scale(20),
    marginHorizontal: Responsive.scale(20)
  },
  firstView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Responsive.scale(10),
    backgroundColor: Colors.white
  },
  secondView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  thirdView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Responsive.scale(20),
    marginBottom: Responsive.scale(20)
  },
  imgStyle: {
    width: '100%',
    height: Responsive.verticalScale(380),
    backgroundColor: Colors.grayDD
  },
  favStyle: {
    position: 'absolute',
    top: Responsive.verticalScale(340),
    right: Responsive.scale(20),
    padding: Responsive.scale(6),
    borderRadius: Responsive.moderateScale(30),
    backgroundColor: Colors.white
  },
  favImgStyle: {
    width: Responsive.scale(15),
    height: Responsive.scale(15)
  },

  nameStyle: {
    flex: 1,
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(18),
    color: Colors.black,
    marginBottom: Responsive.scale(6)
  },
  subTitleStyle: {
    fontFamily: Fonts.regular,
    fontSize: Responsive.moderateScale(11),
    color: Colors.gray66,
    marginBottom: Responsive.scale(5)
  },
  reviewStyle: {
    marginTop: Responsive.verticalScale(5),
    flexDirection: 'row',
    alignItem: 'center',
    marginRight: Responsive.scale(33),
    justifyContent: 'center',
    marginBottom: Responsive.scale(-5)
  },
  availableStoke: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(11),
    color: Colors.black,
    marginTop: Responsive.scale(8)
  },
  sizeDescStyle: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.black,
    marginTop: Responsive.scale(10),
    marginBottom: Responsive.scale(14)
  },
  descriptionStl: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.black,
    marginTop: Responsive.scale(8),
    marginBottom: Responsive.scale(10)
  },
  priceTitle: {
    fontFamily: Fonts.medium,
    fontSize: Responsive.moderateScale(10),
    color: Colors.grayAA
  },
  priceStyle: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(18),
    color: Colors.black
  },
  addCartBtn: {
    flexDirection: 'row',
    width: Responsive.scale(200),
    backgroundColor: Colors.black,
    height: Responsive.scale(45),
    borderRadius: Responsive.scale(40),
    justifyContent: 'center',
    alignItems: 'center'
  },
  addCartTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.white
  },
  addImgStyle: {
    marginRight: Responsive.scale(10),
    width: Responsive.scale(15),
    height: Responsive.scale(16)
  },
  colorView: {
    borderRadius: Responsive.scale(20),
    marginTop: Responsive.scale(5),
    backgroundColor: Colors.white,
    width: Responsive.scale(40),
    paddingVertical: Responsive.verticalScale(10),
    alignItems: 'center',
    elevation: 8,
    shadowColor: Colors.black,
    shadowOffset: {width: 1, height: 5},
    shadowOpacity: 0.25,
    shadowRadius: 5
  },
  selectSize: {
    borderRadius: Responsive.moderateScale(50),
    borderWidth: Responsive.moderateScale(2),
    borderColor: Colors.grayDD,
    height: Responsive.verticalScale(40),
    width: Responsive.scale(40),
    marginRight: Responsive.scale(15),
    justifyContent: 'center',
    alignItems: 'center'
  },
  sizeTxt: {
    fontSize: Responsive.moderateScale(14),
    fontFamily: Fonts.semi_bold,
    color: Colors.gray88,
    textAlign: 'center'
  },
  rateStyle: {
    flexDirection: 'row'
  },
  scBg: {
    backgroundColor: Colors.grayDD
  },
  statusBar: {
    height: '5%',
    backgroundColor: Colors.grayDD
  },
  colorStyle: {
    marginBottom: Responsive.scale(6),
    borderRadius: Responsive.moderateScale(10),
    width: Responsive.scale(20),
    height: Responsive.scale(20)
  },
  starImg: {
    width: Responsive.scale(15),
    height: Responsive.scale(20)
  },
  starMargin: {
    marginRight: Responsive.scale(3)
  },
  QtyStyle: {
    marginTop: Responsive.scale(5)
  },
  sizeStyle: {
    flexDirection: 'row'
  },
  revStyle: {
    flex: 1,
    marginTop: Responsive.scale(2)
  },
  sizeActive: {
    backgroundColor: Colors.black,
    color: Colors.white
  },
  activeColorStyle: {
    borderColor: 'green',
    borderWidth: Responsive.moderateScale(3)
  }
})
