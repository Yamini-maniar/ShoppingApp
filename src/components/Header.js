import {Image, StyleSheet, View} from 'react-native'

import Responsive from '../helper/Responsive '
import ImageFile from './ImageFile'

const Header = () => {
  return (
    <View style={styles.rootView}>
      <Image source={ImageFile.menuImg} style={styles.imgLeft} resizeMode="contain" />
      <Image source={ImageFile.userImg} style={styles.imgRight} resizeMode="contain" />
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  rootView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: Responsive.verticalScale(30)
  },
  imgRight: {
    width: Responsive.scale(40),
    height: Responsive.verticalScale(40)
  },
  imgLeft: {
    width: Responsive.scale(35),
    height: Responsive.verticalScale(35)
  }
})
