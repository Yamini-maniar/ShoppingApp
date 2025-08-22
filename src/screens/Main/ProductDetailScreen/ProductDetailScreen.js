import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from 'react-native'

import {useDispatch, useSelector} from 'react-redux'

import {styles} from './ProductDetailScreenStyle'

import QuantityBtn from '../../../components/QuantityBtn'

import ImageFile from '../../../components/ImageFile'
import HeaderBar from '../../../components/HeaderBar'
import {Colors} from '../../../helper/Colors'
import {useNavigation} from '@react-navigation/native'
import AppContainer from '../../../components/AppContainer'
import CommonStyle from '../../../helper/CommonStyle'

import {useEffect, useState} from 'react'
// import {addFavorite} from '../../../store/FavoriteProduct'
import {
  addCartData,
  addFavorite,
  getProduct,
  removeFavorite,
  removeProduct,
  updateData
} from '../../../firebase/http'

import Loader from '../../../components/Loader'
import Utility from '../../../helper/Utility'

const ProductDetail = ({route}) => {
  // const {favoriteProduct} = useSelector((state) => state.favItem)

  // const dispatch = useDispatch()
  const navigation = useNavigation()

  const [activeSizeId, setActiveSizeId] = useState(1)
  const [activeColorId, setActiveColorId] = useState(1)
  const [qty, setQty] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  const [productData, setProductData] = useState()

  const productId = route?.params?.id

  // const selectedProduct = ShopData?.find((item) => item?.id === id)

  // const selectedCartProduct = CartData.find((item) => item?.id === id)
  // const isCart = !!selectedCartProduct

  const addRemoveBtn = productData?.isCart ? 'Remove to Cart' : 'Add to Cart'

  // useEffect(() => {
  //   if (productData) {
  //     setActiveSizeId(productInfo[productId]?.size)
  //     setActiveColorId(productInfo[productId]?.color)
  // setQuantity(productInfo[id]?.Qty)
  //   } else {
  // setActiveSizeId(selectedProduct?.size[0]?.id)
  // setActiveColorId(selectedProduct?.color[0]?.id)
  // setQuantity(selectedProduct?.Qty)
  //   }
  // }, [])

  useEffect(() => {
    setIsLoading(true)
    getProduct(productId)
      .then((response) => {
        setQty(response?.cartInfo?.Qty || response?.qty)
        setActiveSizeId(response?.cartInfo?.size || response?.size[0]?.id)
        setActiveColorId(response?.cartInfo?.color || response?.color[0]?.id)

        setProductData(response)
        setIsLoading(false)
      })

      .catch((error) => {
        Alert.alert('Error', error)
        setIsLoading(false)
      })
  }, [])

  const onPressAddCart = async () => {
    if (productData?.isCart) {
      setIsLoading(true)
      const response = await removeProduct(productId)

      setIsLoading(false)
      if (response) {
        setProductData((prevValues) => {
          return {...prevValues, isCart: false}
        })

        setQty(1)
      }
    } else {
      const update = {
        id: productId,
        Qty: qty,
        size: activeSizeId,
        color: activeColorId
      }
      setIsLoading(true)
      const response = await addCartData(update)

      setIsLoading(false)

      if (response) {
        setProductData((prevValues) => {
          return {...prevValues, isCart: true, cartInfo: update}
        })
      }
      // dispatch(addProduct(update))
    }
  }

  useEffect(() => {
    updateData()
  })

  const onQtyChange = async (quantity) => {
    if (quantity === 0) {
      const response = await removeProduct(productId)

      if (response) {
        setProductData((prevValues) => {
          return {...prevValues, isCart: false, cartInfo: null}
        })
      }
    } else {
      setQty(quantity)
      updateCartInfo(quantity, 2)
    }
  }

  const rate = [1, 2, 3, 4, 5]

  const renderRatingView = () => {
    return (
      <View style={styles.firstView}>
        <View style={CommonStyle.flex}>
          <Text style={styles.nameStyle}>{productData?.name}</Text>
          <Text style={styles.subTitleStyle}>{productData?.subTitle}</Text>
          <View style={styles.reviewStyle}>
            <View style={styles.rateStyle}>
              {rate.map((item) => {
                const img = item <= productData?.star ? ImageFile.fillStarImg : ImageFile.starImg
                const c = item <= productData?.star ? Colors.yellowFF : Colors.black
                return (
                  <View style={styles.starMargin} key={item.toString()}>
                    <Image
                      source={img}
                      resizeMode="contain"
                      style={[styles.starImg, {tintColor: c}]}
                    />
                  </View>
                )
              })}
            </View>
            <Text style={styles.revStyle}>(200 Reviews)</Text>
          </View>
        </View>
        <View style={styles.QtyStyle}>
          {productData?.isCart && <QuantityBtn quantity={qty} onQtyChange={onQtyChange} />}

          <Text style={styles.availableStoke}>Available in stoke</Text>
        </View>
      </View>
    )
  }

  const onPressFavorite = async (item) => {
    const tempProductData = Utility.deepClown(item)

    if (item?.isFav) {
      const response = await removeFavorite(item?.id)

      if (response) {
        tempProductData.isFav = false
        // setProductData(tempProductData)
      }
    } else {
      const response = await addFavorite(tempProductData)

      if (response) {
        tempProductData.isFav = true
      }
      // setProductData(tempProductData)
      // dispatch(addFavorite(updateFavorite))
    }

    setProductData(tempProductData)
  }

  const imageView = () => {
    return (
      <>
        <Image
          source={{
            uri: productData?.img
          }}
          style={styles.imgStyle}
          resizeMode="contain"
        />
        <TouchableOpacity style={styles.favStyle} onPress={() => onPressFavorite(productData)}>
          <Image
            source={productData?.isFav ? ImageFile.favImg : ImageFile.heartFavImg}
            style={styles.favImgStyle}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </>
    )
  }

  const onPressSize = async (item) => {
    if (productData?.isCart) {
      const updateSize = {
        id: productData?.cartInfo?.id,
        size: item.id
      }
      setActiveSizeId(item?.id)

      // updateCartInfo({size: item.id, qty: qty, color: activeColorId})

      updateCartInfo(item?.id, 1)
    } else {
      setActiveSizeId(item?.id)
    }
  }

  const updateCartInfo = async (value, key) => {
    if (productData?.isCart) {
      const update = productData?.cartInfo
      if (key === 1) {
        update.size = value
      }

      if (key === 2) {
        update.Qty = value
      }

      if (key === 3) {
        update.color = value
      }

      const response = await updateData(update)
    }
  }

  const onPressColor = async (itemId) => {
    if (productData.isCart) {
      const updateColor = {
        id: productData?.cartInfo?.id,
        color: itemId?.id
      }
      setActiveColorId(itemId?.id)
      updateCartInfo(itemId?.id, 3)
    } else {
      setActiveColorId(itemId?.id)
    }
  }
  const sizeColorView = () => {
    return (
      <>
        <View>
          <Text style={styles.sizeDescStyle}>Size</Text>
          <View style={styles.sizeStyle}>
            {productData?.size.map((item) => {
              const activeStateSize = item?.id === activeSizeId
              return (
                <TouchableOpacity
                  style={[styles.selectSize, activeStateSize && styles.sizeActive]}
                  key={item?.id}
                  onPress={() => onPressSize(item)}
                >
                  <Text style={[styles.sizeTxt, activeStateSize && styles.sizeActive]}>
                    {item.s}
                  </Text>
                </TouchableOpacity>
              )
            })}
          </View>
        </View>
        <View style={styles.colorView}>
          {productData?.color?.map((item) => {
            const checkColor = item?.id === activeColorId

            return (
              <TouchableOpacity
                style={[
                  styles.colorStyle,
                  {backgroundColor: item?.clr},
                  checkColor && styles.activeColorStyle
                ]}
                key={item?.id}
                onPress={() => onPressColor(item)}
              />
            )
          })}
        </View>
      </>
    )
  }

  const addCartView = () => {
    return (
      <View style={styles.thirdView}>
        <View>
          <Text style={styles.priceTitle}>Total Price</Text>
          <Text style={styles.priceStyle}>${productData?.price * (qty || 1)}</Text>
        </View>
        <TouchableOpacity style={styles.addCartBtn} onPress={onPressAddCart}>
          <Image source={ImageFile.addImg} style={styles.addImgStyle} resizeMode="contain" />
          <Text style={styles.addCartTxt}>{addRemoveBtn}</Text>
        </TouchableOpacity>
      </View>
    )
  }

  const showStatusBar = () => {
    return (
      <View style={{backgroundColor: Colors.gray88}}>
        <StatusBar barStyle={'dark-content'} translucent backgroundColor={Colors.gray88} />
      </View>
    )
  }

  return (
    <>
      <AppContainer isHeaderShow={false}>
        <View style={styles.statusBar}>
          <StatusBar barStyle={'dark-content'} translucent backgroundColor={Colors.gray88} />
        </View>
        <ScrollView style={styles.scBg}>
          <View style={styles.rootContainer}>
            <HeaderBar isShowBack={true} isShowBag={true} />
            <View style={styles.rootView}>
              {imageView()}
              <View style={styles.mainView}>
                <View style={styles.detailView}>
                  {renderRatingView()}
                  <View style={styles.secondView}>{sizeColorView()}</View>

                  <Text style={styles.descriptionStl}>Description</Text>
                  <Text>{productData?.description}</Text>

                  {addCartView()}
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
        <Loader isLoading={isLoading} />
      </AppContainer>
    </>
  )
}

export default ProductDetail
