import {
  Alert,
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native'

import {styles} from './HomeScreenStyle'

import {useIsFocused, useNavigation} from '@react-navigation/native'
import {useDispatch, useSelector} from 'react-redux'
import Screen from '../../../helper/Screen'
import ImageFile from '../../../components/ImageFile'
import Header from '../../../components/Header'
import AppContainer from '../../../components/AppContainer'

import CommonStyle from '../../../helper/CommonStyle'
import {getDiscount, getAllProduct, addFavorite, removeFavorite} from '../../../firebase/http'
import {useEffect, useState} from 'react'

import Loader from '../../../components/Loader'
import Const from '../../../helper/Const'

const HomeScreen = () => {
  const [isLoading, setIsLoading] = useState()
  const [shopData, setShopData] = useState()

  const [fav, setFav] = useState()
  const [discountData, setDiscountData] = useState()

  const navigation = useNavigation()

  const dispatch = useDispatch()

  const productData = shopData?.slice(0, 4) || []

  const focus = useIsFocused()
  const onPress = () => {
    navigation.push(Screen.ViewListScreen)
  }
  const getProductData = async () => {
    setIsLoading(true)

    const product = await getAllProduct().catch((error) => {
      Alert.alert('Error', error)
    })

    const discount = await getDiscount().catch((error) => {
      Alert.alert('Error', error)
    })

    setIsLoading(false)
    setShopData(product)
    setDiscountData(discount)
  }

  useEffect(() => {
    if (focus) {
      getProductData()
    }
  }, [focus])

  const onPressProduct = (id) => {
    navigation.push(Screen.ProductDetailScreen, {id})
  }

  const onPressFavorite = async (item, index) => {
    const tempShopData = JSON.parse(JSON.stringify(shopData))

    if (item?.isFav) {
      const response = await removeFavorite(item?.id)

      if (response) {
        tempShopData[index].isFav = false
      }
    } else {
      const response = await addFavorite(item)

      if (response) {
        tempShopData[index].isFav = true
      }
    }
    setShopData(tempShopData)
  }

  const renderShopList = ({item, index}) => {
    const isOdd = index % 2 === 0

    return (
      <TouchableOpacity
        style={[styles.rootView, isOdd && styles.imgContainer]}
        onPress={() => {
          onPressProduct(item.id)
        }}
      >
        <View>
          <TouchableOpacity
            style={styles.touchableStyle}
            onPress={() => onPressFavorite(item, index)}
          >
            <Image
              source={item.isFav ? ImageFile.favImg : ImageFile.heartFavImg}
              style={styles.favImgStyle}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <View style={styles.imgView}>
            <Image source={{uri: item?.img}} style={styles.imgStyle} resizeMode="contain" />
          </View>
          <View>
            <Text style={styles.nameTxt} numberOfLines={1}>
              {item?.name}
            </Text>
            <Text style={styles.subTitleStyle}>{item?.subTitle}</Text>
            <Text style={styles.nameTxt}>$ {item?.price}</Text>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

  const renderDiscount = ({item}) => {
    return (
      <View style={styles.discMainView}>
        <ImageBackground source={ImageFile.sliderImg} style={styles.flatImg}>
          <View style={CommonStyle.paddingStyle}>
            <Text style={styles.discTxt}>{item.discount}</Text>
            <Text style={styles.offerTxt}>{item.title}</Text>
            <Text style={styles.codeTxt}>with code: {item.code}</Text>
            <TouchableOpacity style={styles.btnContainer}>
              <Text style={styles.btnText}>Get Now</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>
    )
  }

  const searchView = () => {
    return (
      <View style={styles.searchView}>
        <View style={styles.search}>
          <Image source={ImageFile.searchImg} style={styles.searchStyle} resizeMode="contain" />
          <TextInput placeholder="Search.." />
        </View>
        <TouchableOpacity>
          <Image source={ImageFile.settingImg} style={styles.settingImg} resizeMode="contain" />
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <AppContainer>
      <View style={styles.rootContainer}>
        <View style={styles.headerStyle}>
          <Header />
        </View>
        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollStyle}>
          <Text style={styles.headerText}>Welcome,</Text>
          <Text style={styles.text}>Our Fashion app</Text>
          {searchView()}
          <FlatList
            data={discountData}
            extraData={discountData}
            keyExtractor={(item, index) => `discount ${index}`}
            renderItem={renderDiscount}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
          <View style={styles.newArrivalView}>
            <Text style={styles.newArrivalTxt}>New Arrival</Text>
            <TouchableOpacity onPress={onPress}>
              <Text style={styles.viewAllTxt}>View All</Text>
            </TouchableOpacity>
          </View>

          {productData.length === 0 ? (
            <View style={styles.errorView}>
              <Text style={styles.errorMsg}>No Record Found</Text>
            </View>
          ) : (
            <FlatList
              data={productData}
              extraData={productData}
              keyExtractor={(item, index) => `list ${item?.id}`}
              renderItem={renderShopList}
              numColumns={2}
              scrollEnabled={false}
            />
          )}
        </ScrollView>
      </View>
      <Loader isLoading={isLoading} />
    </AppContainer>
  )
}

export default HomeScreen
