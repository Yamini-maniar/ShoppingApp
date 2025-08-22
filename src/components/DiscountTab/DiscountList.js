import {FlatList, ImageBackground, StyleSheet, Text, TouchableOpacity, View} from 'react-native'

import Responsive from '../../helper/Responsive '
import Fonts from '../../helper/Fonts'
import {Colors} from '../../helper/Colors'
import ImageFile from '../ImageFile'

const DiscountList = ({data}) => {
  return (
    <View style={styles.rootView}>
      <FlatList
        data={data}
        extraData={data}
        keyExtractor={(item, index) => `discount ${index}`}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={() => {
          return <View style={styles.imgDiscStyle} />
        }}
        renderItem={({item}) => {
          return (
            <ImageBackground source={ImageFile.sliderImg} style={styles.flatImg}>
              <View style={styles.txtView}>
                <Text style={styles.discTxt}>{item.discount}</Text>
                <Text style={styles.offerTxt}>{item.title}</Text>
                <Text style={styles.codeTxt}>with code: {item.code}</Text>
                <TouchableOpacity style={styles.btnContainer}>
                  <Text style={styles.btnText}>Get Now</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          )
        }}
      />
    </View>
  )
}

export default DiscountList

const styles = StyleSheet.create({
  rootView: {
    marginTop: Responsive.verticalScale(18)
  },

  flatImg: {
    borderRadius: Responsive.moderateScale(30),
    width: Responsive.scale(260),
    height: Responsive.verticalScale(160),
    overflow: 'hidden'
  },
  imgDiscStyle: {
    height: '100%',
    marginHorizontal: Responsive.scale(7)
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
    backgroundColor: 'black',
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
  txtView: {
    padding: Responsive.scale(20)
  }
})
