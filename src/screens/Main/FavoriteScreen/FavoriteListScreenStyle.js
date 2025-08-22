import {StyleSheet} from 'react-native'
import Responsive from '../../../helper/Responsive '
import Fonts from '../../../helper/Fonts'
import {Colors} from '../../../helper/Colors'

const styles = StyleSheet.create({
  rootView: {
    paddingHorizontal: Responsive.scale(20),
    marginTop: Responsive.scale(10)
  },
  firstView: {
    backgroundColor: Colors.white,
    flexDirection: 'row',
    marginHorizontal: Responsive.scale(3),
    marginTop: Responsive.scale(4),
    marginBottom: Responsive.scale(20),
    borderRadius: Responsive.moderateScale(15),
    padding: Responsive.scale(10),
    elevation: 10,
    shadowColor: Colors.black,
    shadowOffset: {width: 2, height: 5},
    shadowOpacity: 0.25,
    shadowRadius: 5
  },
  deleteContainer: {
    backgroundColor: Colors.black,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    height: '80%',
    marginHorizontal: Responsive.scale(10),
    marginTop: Responsive.scale(4),
    marginBottom: Responsive.scale(20),
    borderRadius: Responsive.moderateScale(15),
    padding: Responsive.scale(10)
  },
  favTxt: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(20),
    color: Colors.black,
    position: 'absolute',
    top: Responsive.scale(12),
    left: Responsive.scale(60)
  },
  imgStyle: {
    width: Responsive.scale(80),
    height: Responsive.scale(80),
    backgroundColor: Colors.grayDD,
    borderRadius: Responsive.moderateScale(10),
    marginRight: Responsive.scale(10)
  },
  titlePriceTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.black
  },
  subTitleTxt: {
    fontFamily: Fonts.medium,
    fontSize: Responsive.moderateScale(11),
    color: Colors.grayAA,
    marginTop: Responsive.scale(5)
  },
  textSpace: {
    justifyContent: 'space-between'
  },
  deleteBtnView: {
    width: '10%',
    alignItems: 'center'
  },
  deleteBtn: {
    width: Responsive.scale(20),
    height: Responsive.scale(20)
  },
  secondView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  addCartBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Responsive.scale(100),
    height: Responsive.scale(30),
    borderRadius: Responsive.moderateScale(30),
    backgroundColor: Colors.black,
    marginLeft: Responsive.scale(80)
  },
  addCartTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.white
  },
  errorView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  errorMsg: {
    fontSize: Responsive.moderateScale(16),
    fontFamily: Fonts.bold,
    color: Colors.grayAA
  }
})

export default styles
