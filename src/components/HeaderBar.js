import {Image, StyleSheet, TouchableOpacity, View} from 'react-native'

import Responsive from '../helper/Responsive '
import ImageFile from './ImageFile'
import {useNavigation} from '@react-navigation/native'
import Screen from '../helper/Screen'

const HeaderBar = ({isShowBack, isShowBag, isSetting}) => {
  const navigation = useNavigation()

  const onPressBackBtn = () => {
    navigation.goBack()
  }

  const onPressCart = () => {
    navigation.navigate(Screen.CartScreen)
  }
  return (
    <View style={styles.headerView}>
      <TouchableOpacity onPress={onPressBackBtn} style={styles.touchBack}>
        {isShowBack && (
          <Image source={ImageFile.backImg} style={styles.backImgStyle} resizeMode="contain" />
        )}
      </TouchableOpacity>

      <View style={styles.rightSideHeader}>
        {isShowBag && (
          <TouchableOpacity style={styles.clickBtn} onPress={onPressCart}>
            <Image source={ImageFile.cartBagImg} style={styles.backImgStyle} resizeMode="contain" />
          </TouchableOpacity>
        )}
        {isSetting && (
          <TouchableOpacity style={styles.clickBtn}>
            <Image source={ImageFile.settings} style={styles.backImgStyle} resizeMode="contain" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}

HeaderBar.defaultProps = {
  isShowBack: false,
  isShowBag: false,
  isSetting: false
}

export default HeaderBar

const styles = StyleSheet.create({
  headerView: {
    height: Responsive.scale(50),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: Responsive.scale(20)
  },
  backImgStyle: {
    width: '60%',
    height: '60%'
  },
  touchBack: {
    width: Responsive.scale(50),
    height: Responsive.scale(50),
    justifyContent: 'center',
    alignItems: 'flex-start'
  },
  clickBtn: {
    width: Responsive.scale(50),
    height: Responsive.scale(50),
    justifyContent: 'center',
    alignItems: 'flex-end'
  },

  rightSideHeader: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end'
  }
})
