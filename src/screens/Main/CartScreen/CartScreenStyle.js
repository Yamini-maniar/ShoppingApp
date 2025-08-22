import {StyleSheet} from 'react-native'
import Responsive from '../../../helper/Responsive '
import Fonts from '../../../helper/Fonts'
import {Colors} from '../../../helper/Colors'

const styles = StyleSheet.create({
  rootContainer: {
    paddingHorizontal: Responsive.scale(20)
  },
  noRecord: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(18),
    color: Colors.gray88
  },
  noRecordView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  firstView: {
    backgroundColor: Colors.white,
    flexDirection: 'row',
    marginHorizontal: Responsive.scale(2),
    marginBottom: Responsive.scale(18),
    borderRadius: Responsive.moderateScale(15),
    padding: Responsive.scale(12),
    elevation: 10,
    shadowColor: Colors.black,
    // shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.25,
    shadowRadius: 5
  },
  myCartTxt: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(18),
    color: Colors.black
  },
  imgStyle: {
    width: Responsive.scale(80),
    height: Responsive.scale(80),
    backgroundColor: Colors.grayDD,
    borderRadius: Responsive.scale(10),
    marginRight: Responsive.scale(10)
  },
  namePriceStyle: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.black
  },
  subTitleTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.scale(14),
    color: Colors.gray66,
    marginBottom: Responsive.scale(20)
  },
  priceStyle: {
    fontFamily: Fonts.bold,
    fontSize: Responsive.moderateScale(14),
    color: Colors.black,
    marginRight: Responsive.scale(90)
  },
  priceQtyView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  promoCode: {
    flex: 1,
    margin: Responsive.scale(10),
    height: Responsive.scale(40)
  },
  promoView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: Responsive.scale(5),
    width: Responsive.scale(325),
    height: Responsive.scale(50),
    marginTop: Responsive.scale(30),
    marginBottom: Responsive.scale(20),
    backgroundColor: Colors.grayF3,
    borderRadius: Responsive.moderateScale(10),
    overflow: 'hidden'
  },
  codeView: {
    width: Responsive.scale(60),
    height: Responsive.scale(30),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Responsive.moderateScale(10),
    backgroundColor: Colors.black,
    margin: Responsive.scale(10)
  },
  codeTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(11),
    color: Colors.white
  },
  totalTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.scale(14),
    color: Colors.gray88
  },
  priceTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(20),
    color: Colors.black
  },
  totalPriceView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Responsive.scale(40)
  },
  checkView: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Responsive.scale(20),
    marginBottom: Responsive.scale(20),
    padding: Responsive.scale(10),
    backgroundColor: Colors.black,
    borderRadius: Responsive.scale(10)
  },
  checkTxt: {
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.white
  },
  checkImg: {
    width: Responsive.scale(30),
    height: Responsive.scale(30)
  },
  itemSeparator: {
    height: StyleSheet.hairlineWidth
  },
  qaContainer: {
    backgroundColor: Colors.black,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    height: '83%',
    marginHorizontal: Responsive.scale(10),
    marginBottom: Responsive.scale(20),
    borderRadius: Responsive.moderateScale(15),
    padding: Responsive.scale(10)
  },
  deleteBtnView: {
    width: '12%',
    alignItems: 'center'
  },
  deleteBtn: {
    width: Responsive.scale(20),
    height: Responsive.scale(20)
  }
})

export default styles
