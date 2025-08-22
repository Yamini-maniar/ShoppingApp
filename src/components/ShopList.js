import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import Responsive from '../helper/Responsive '
import Fonts from '../helper/Fonts'
import {Colors} from '../helper/Colors'

import {useNavigation} from '@react-navigation/native'
import Screen from '../helper/Screen'
import ImageFile from './ImageFile'

const ShopList = ({shopList, scrollEnabled = true}) => {
  const navigation = useNavigation()

  const onPress = (id) => {
    navigation.push(Screen.ProductDetailScreen, {id})
  }

  const shopRenderItem = ({item, index}) => {
    const isOdd = index % 2 === 0

    return (
      <TouchableOpacity
        style={[styles.rootView, isOdd && styles.imgContainer]}
        onPress={() => onPress(item.id)}
      >
        <View>
          <TouchableOpacity style={styles.touchableStyle}>
            <Image source={ImageFile.favoriteImg} style={styles.favImg} resizeMode="contain" />
          </TouchableOpacity>
          <View style={styles.imgView}>
            <Image source={{uri: item.img}} style={styles.imgStyle} resizeMode="contain" />
          </View>
          <View>
            <Text style={styles.nameTxt} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.subTitleStyle}>{item.subTitle}</Text>
            <Text style={styles.nameTxt}>$ {item.price}</Text>
          </View>
        </View>
      </TouchableOpacity>
    )
  }
  return (
    <FlatList
      data={shopList}
      extraData={shopList}
      showsVerticalScrollIndicator={false}
      scrollEnabled={scrollEnabled}
      keyExtractor={(item, index) => `list ${item?.id}`}
      numColumns={2}
      renderItem={shopRenderItem}
    />
  )
}

export default ShopList

const styles = StyleSheet.create({
  rootView: {
    flex: 1,
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Responsive.scale(5)
  },
  touchableStyle: {
    position: 'absolute',
    top: Responsive.scale(20),
    right: Responsive.scale(15),
    zIndex: 100
  },
  imgStyle: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.grayDD,
    borderRadius: Responsive.scale(20)
  },
  imgView: {
    width: Responsive.scale(155),
    height: Responsive.scale(170),
    marginVertical: Responsive.verticalScale(8),
    marginTop: Responsive.verticalScale(10)
  },
  nameTxt: {
    fontSize: Responsive.moderateScale(16),
    fontFamily: Fonts.bold,
    color: Colors.black,
    textAlign: 'center',
    flexWrap: 'wrap'
  },
  imgContainer: {
    marginRight: Responsive.scale(8)
  },
  subTitleStyle: {
    textAlign: 'center'
  },
  favImg: {
    width: Responsive.scale(20),
    height: Responsive.scale(20)
  }
})
