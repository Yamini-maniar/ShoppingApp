import {StyleSheet} from 'react-native'
import Responsive from '../../../helper/Responsive '
import {Colors} from '../../../helper/Colors'
import Fonts from '../../../helper/Fonts'

const styles = StyleSheet.create({
  mapView: {
    width: '100%',
    height: '35%',
    backgroundColor: Colors.grayDD,
    borderRadius: Responsive.moderateScale(15),
    overflow: 'hidden'
  },
  trackView: {
    marginTop: Responsive.verticalScale(25)
  },
  colPointTxt: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(18),
    color: Colors.black,
    marginBottom: Responsive.moderateScale(10)
  },
  timeTxt: {
    fontFamily: Fonts.regular,
    fontSize: Responsive.moderateScale(16),
    color: Colors.grayAA
  },
  infoTxt: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  compassView: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Responsive.scale(30),
    height: Responsive.scale(30),
    backgroundColor: Colors.black,
    borderRadius: Responsive.moderateScale(30)
  },
  compassImg: {
    width: Responsive.scale(15),
    height: Responsive.scale(15),
    tintColor: Colors.white,
    transform: [
      {
        rotate: '270deg'
      }
    ]
  },
  lineView: {
    paddingVertical: Responsive.scale(10)
  },
  line: {
    height: Responsive.verticalScale(1),
    width: '100%',
    backgroundColor: Colors.grayDD
  },
  changeView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Responsive.scale(15)
  },
  orderTxt: {
    fontFamily: Fonts.regular,
    fontSize: Responsive.moderateScale(15),
    color: Colors.grayAA
  },
  changeBtn: {
    backgroundColor: Colors.black,
    borderRadius: Responsive.moderateScale(12)
  },
  changeTxt: {
    padding: Responsive.scale(8),
    fontFamily: Fonts.medium,
    fontSize: Responsive.moderateScale(14),
    color: Colors.white
  },
  historyTxt: {
    marginVertical: Responsive.scale(10),
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.black
  },
  mainTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.black
  },
  subTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.grayDD
  },
  lineStyle: {
    width: Responsive.scale(2),
    backgroundColor: Colors.black,
    height: Responsive.scale(30),
    marginTop: Responsive.verticalScale(2)
  },
  lineCircle: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  hstMainView: {
    flexDirection: 'row',
    marginVertical: Responsive.scale(3)
  },
  circleStyle: {
    width: Responsive.scale(8),
    height: Responsive.verticalScale(8),
    borderRadius: Responsive.moderateScale(6),
    backgroundColor: Colors.black
  },
  space: {
    marginHorizontal: Responsive.scale(5)
  }
})

export default styles
