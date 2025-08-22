import {StyleSheet} from 'react-native'
import Responsive from '../../../helper/Responsive '
import Fonts from '../../../helper/Fonts'
import {Colors} from '../../../helper/Colors'

export const styles = StyleSheet.create({
  rootContainer: {
    paddingHorizontal: Responsive.scale(20),
    paddingBottom: Responsive.scale(20)
  },
  userTitle: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(20),
    color: Colors.black
  },
  firstView: {
    justifyContent: 'center',
    paddingLeft: Responsive.scale(20),
    height: Responsive.scale(80),
    elevation: 8,
    shadowColor: Colors.black,
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.25,
    shadowRadius: 5,
    borderRadius: Responsive.scale(10),
    backgroundColor: Colors.white
  },
  secondView: {
    marginTop: Responsive.scale(30),
    borderRadius: Responsive.scale(30),
    borderWidth: Responsive.scale(2),
    borderColor: Colors.grayDD,
    paddingTop: Responsive.scale(20),
    paddingLeft: Responsive.scale(20),
    paddingBottom: Responsive.scale(25),
    justifyContent: 'center'
  },
  userName: {
    flex: 1,
    fontFamily: Fonts.bold,
    color: Colors.black,
    fontSize: Responsive.moderateScale(18),
    marginTop: Responsive.scale(5)
  },
  userTxt: {
    flex: 1,
    fontFamily: Fonts.medium,
    fontSize: Responsive.moderateScale(14),
    color: Colors.gray66,
    marginTop: Responsive.scale(-5)
  },

  imgBackStyle: {
    backgroundColor: Colors.grayDD,
    height: Responsive.scale(40),
    width: Responsive.scale(40),
    justifyContent: 'center',
    borderRadius: Responsive.scale(8),
    marginRight: Responsive.scale(15)
  },
  personImgStyle: {
    width: Responsive.scale(60),
    height: Responsive.scale(60),
    borderRadius: Responsive.moderateScale(10),
    marginRight: Responsive.scale(20)
  },
  commonImgStyle: {
    width: Responsive.scale(20),
    height: Responsive.scale(20),
    marginLeft: Responsive.scale(10)
  },
  personalTxt: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(18),
    color: Colors.black
  },
  commonStyle: {
    marginTop: Responsive.scale(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: Responsive.scale(20)
  },
  forwardImgStyle: {
    width: Responsive.scale(20),
    height: Responsive.scale(20)
  },
  common: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  cmStyle: {
    flexDirection: 'row'
  }
})
