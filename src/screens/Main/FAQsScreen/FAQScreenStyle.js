import {StyleSheet} from 'react-native'
import Fonts from '../../../helper/Fonts'
import Responsive from '../../../helper/Responsive '
import {Colors} from '../../../helper/Colors'

const styles = StyleSheet.create({
  headerTitle: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(18),
    color: Colors.black,
    position: 'absolute',
    top: Responsive.verticalScale(15),
    left: Responsive.scale(60)
  },
  titleView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.white
  },
  titleTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.scale(14),
    color: Colors.black
  },
  contentView: {
    flex: 1,
    marginTop: Responsive.scale(5)
  },
  contentTxt: {
    flex: 1,
    fontFamily: Fonts.medium,
    fontSize: Responsive.moderateScale(12),
    color: Colors.black
  },
  titleSection: {
    padding: Responsive.scale(10),
    borderWidth: Responsive.moderateScale(1),
    backgroundColor: Colors.white,
    borderRadius: Responsive.moderateScale(8),
    marginBottom: Responsive.scale(10)
  },
  imgStyle: {
    width: Responsive.scale(20),
    height: Responsive.scale(20)
  }
})

export default styles
