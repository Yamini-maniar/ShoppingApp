import {Alert, Image, ScrollView, Text, TextInput, TouchableOpacity, View} from 'react-native'
import styles from './CartScreenStyle'

import QuantityBtn from '../../../components/QuantityBtn'
import ImageFile from '../../../components/ImageFile'
import SwipeableFlatList from 'react-native-swipeable-list'
import React, {useEffect, useState} from 'react'
import AppContainer from '../../../components/AppContainer'
import CommonStyle from '../../../helper/CommonStyle'

import {getCartProduct, removeProduct, updateData} from '../../../firebase/http'
import Loader from '../../../components/Loader'
import Utility from '../../../helper/Utility'
import {useIsFocused, useNavigation} from '@react-navigation/native'
import Screen from '../../../helper/Screen'

const CartScreen = () => {
  const [cartData, setCartData] = useState([])

  const [isLoading, setIsLoading] = useState(false)

  const isFocus = useIsFocused()
  const navigation = useNavigation()

  useEffect(() => {
    if (isFocus) {
      setIsLoading(true)
      getCartProduct()
        .then((response) => {
          setIsLoading(false)
          setCartData(response)
        })
        .catch((error) => {
          setIsLoading(false)
          Alert.alert('Error', error)
        })
    }
  }, [isFocus])

  const extractItemKey = (item) => {
    return item?.id
  }

  const renderItemSeparator = () => {
    return <View style={styles.itemSeparator} />
  }

  const onPressDelete = async (index) => {
    const tempData = Utility.deepClown(cartData)

    const response = await removeProduct(tempData[index]?.cartInfo?.id)

    const cartProduct = tempData.filter((item) => {
      if (item?.cartInfo?.id !== tempData[index]?.cartInfo?.id) {
        return item
      }
    })
    setCartData(cartProduct)
  }

  const renderQuickAction = (index, qaItem) => {
    return (
      <TouchableOpacity onPress={() => onPressDelete(index, qaItem?.id)} style={styles.qaContainer}>
        <View style={styles.deleteBtnView}>
          <Image source={ImageFile.deleteImg} resizeMode="contain" style={styles.deleteBtn} />
        </View>
      </TouchableOpacity>
    )
  }

  const totalSum = () => {
    let total = 0
    cartData?.map((item) => {
      return (total = total + item?.price * item?.cartInfo?.Qty)
    })

    return total
  }
  const totalPrice = totalSum()

  const onQtyChange = async (quantity, index) => {
    const tempCartData = JSON.parse(JSON.stringify(cartData))

    tempCartData[index].cartInfo.Qty = quantity

    if (quantity === 0) {
      onPressDelete(index)
    } else {
      setCartData(tempCartData)
      const response = await updateData(tempCartData[index].cartInfo)
    }
  }

  const onPressCartProduct = (id) => {
    navigation.push(Screen.ProductDetailScreen, {id})
  }

  const renderCartData = ({item, index}) => {
    return (
      <TouchableOpacity style={styles.firstView} onPress={() => onPressCartProduct(item?.id)}>
        <Image source={{uri: item?.img}} style={styles.imgStyle} resizeMode="contain" />

        <View>
          <Text style={styles.namePriceStyle}>{item?.name}</Text>
          <Text style={styles.subTitleTxt}>{item?.subTitle}</Text>

          <View style={styles.priceQtyView}>
            <Text style={styles.priceStyle}>${item?.price * (item?.cartInfo?.Qty || 1)}</Text>

            <QuantityBtn
              quantity={item?.cartInfo?.Qty}
              onQtyChange={(value) => onQtyChange(value, index)}
            />
          </View>
        </View>
      </TouchableOpacity>
    )
  }
  return (
    <>
      <AppContainer>
        <View style={CommonStyle.paddingStyle}>
          <Text style={styles.myCartTxt}>My Cart</Text>
        </View>
        {cartData.length === 0 ? (
          <View style={styles.noRecordView}>
            <Text style={styles.noRecord}>Record not Found</Text>
          </View>
        ) : (
          <ScrollView>
            <View style={styles.rootContainer}>
              <SwipeableFlatList
                keyExtractor={extractItemKey}
                data={cartData}
                renderItem={renderCartData}
                maxSwipeDistance={60}
                renderQuickActions={({index, item}) => renderQuickAction(index, item)}
                shouldBounceOnMount={true}
                scrollEnabled={false}
                ItemSeparatorComponent={renderItemSeparator}
              />

              <View style={styles.promoView}>
                <TextInput style={styles.promoCode} placeholder="Promo Code" />

                <TouchableOpacity style={styles.codeView}>
                  <Text style={styles.codeTxt}>Apply</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.totalPriceView}>
                <Text style={styles.totalTxt}>Total(items):</Text>
                <Text style={styles.priceTxt}>${totalPrice}</Text>
              </View>

              <TouchableOpacity style={styles.checkView}>
                <Text style={styles.checkTxt}>Proceed to check</Text>
                <Image source={ImageFile.checkImg} style={styles.checkImg} resizeMode="contain" />
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
        <Loader isLoading={isLoading} />
      </AppContainer>
    </>
  )
}

export default CartScreen
