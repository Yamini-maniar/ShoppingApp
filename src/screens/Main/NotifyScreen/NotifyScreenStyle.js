import {StyleSheet} from 'react-native'
import Fonts from '../../../helper/Fonts'
import Responsive from '../../../helper/Responsive '
import {Colors} from '../../../helper/Colors'

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    paddingBottom: Responsive.scale(20)
  },
  mainView: {
    padding: Responsive.scale(5),
    flexDirection: 'row',
    alignItems: 'center',
    margin: Responsive.scale(10)
  },
  notifyTxt: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(20),
    color: Colors.black
  },
  imgStyle: {
    marginRight: Responsive.scale(15),
    width: Responsive.scale(50),
    height: Responsive.scale(50),
    borderRadius: 30
  },
  nameStyle: {
    fontFamily: Fonts.semi_bold,
    color: Colors.black
  },
  cmtTxt: {
    fontSize: Responsive.moderateScale(14)
  },
  commentStyle: {
    fontFamily: Fonts.medium,
    color: Colors.gray88
  },
  hourTxt: {
    marginTop: Responsive.scale(5),
    fontFamily: Fonts.medium,
    fontSize: Responsive.scale(14),
    color: Colors.grayAA
  },
  listSeparator: {
    marginHorizontal: Responsive.scale(20),
    borderBottomWidth: Responsive.moderateScale(1)
  }
})

export default styles
