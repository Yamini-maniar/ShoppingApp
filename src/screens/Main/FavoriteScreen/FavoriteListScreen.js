import {View, Text, ScrollView, Image, TouchableOpacity, Alert} from 'react-native'
import AppContainer from '../../../components/AppContainer'

import styles from './FavoriteListScreenStyle'
import SwipeableFlatList from 'react-native-swipeable-list'

import ImageFile from '../../../components/ImageFile'

import HeaderBar from '../../../components/HeaderBar'

import {useEffect, useState} from 'react'
import {addCartData, getFavData, removeFavorite} from '../../../firebase/http'
import {useIsFocused, useNavigation} from '@react-navigation/native'
import Screen from '../../../helper/Screen'
import Loader from '../../../components/Loader'
import Utility from '../../../helper/Utility'

const FavoriteListScreen = () => {
  const [favData, setFavData] = useState()
  const [isLoading, setIsLoading] = useState()

  const navigation = useNavigation()
  const focus = useIsFocused()

  const getFavDataList = async () => {
    setIsLoading(true)
    const response = await getFavData().catch((error) => {
      Alert.alert('Error', error)
    })

    setIsLoading(false)
    setFavData(response)
  }

  useEffect(() => {
    getFavDataList()
  }, [focus])

  const onPressAddCart = async (item) => {
    const findIndex = favData.findIndex((i) => i?.id === item?.id)

    const tempFavData = Utility.deepClown(favData)

    if (!item?.isCart) {
      const update = {
        id: item?.id,
        Qty: item?.qty || 1,
        size: item?.size[0]?.id,
        color: item?.color[0]?.id
      }

      const response = await addCartData(update)

      if (response) {
        tempFavData[findIndex].isFav = true
        tempFavData[findIndex].isCart = true
        tempFavData[findIndex].cartInfo = update
        // getFavDataList()
      }
    }
    setFavData(tempFavData)
    // dispatch(addProduct(update))
  }

  const onPressFavProduct = (id) => {
    navigation.push(Screen.ProductDetailScreen, {id})
  }
  const renderFavData = ({item}) => {
    if (item?.id) {
      return (
        <TouchableOpacity style={styles.firstView} onPress={() => onPressFavProduct(item?.id)}>
          <Image source={{uri: item?.img}} style={styles.imgStyle} resizeMode="contain" />
          <View style={styles.textSpace}>
            <View>
              <Text style={styles.titlePriceTxt}>{item?.name}</Text>
              <Text style={styles.subTitleTxt}>{item?.subTitle}</Text>
            </View>
            <View style={styles.secondView}>
              <Text style={styles.titlePriceTxt}>${item?.price}</Text>

              {!item?.isCart && (
                <TouchableOpacity style={styles.addCartBtn} onPress={() => onPressAddCart(item)}>
                  <Text style={styles.addCartTxt}>Add to Cart</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </TouchableOpacity>
      )
    }
  }

  const extractItemKey = (item) => {
    return `favorite${item?.id}`
  }

  const onPressDelete = async (item) => {
    const response = await removeFavorite(item?.id)

    if (response) {
      getFavDataList()
    }
  }

  const renderQuickDelete = (index, qaItem) => {
    return (
      <View style={styles.deleteContainer}>
        <View style={styles.deleteBtnView}>
          <TouchableOpacity onPress={() => onPressDelete(qaItem)}>
            <Image source={ImageFile.deleteImg} resizeMode="contain" style={styles.deleteBtn} />
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  return (
    <AppContainer>
      <View>
        <HeaderBar isShowBack={true} />
        <Text style={styles.favTxt}>My Favorites</Text>
      </View>
      {favData?.length === 0 ? (
        <View style={styles.errorView}>
          <Text style={styles.errorMsg}>No Record Found</Text>
        </View>
      ) : (
        <ScrollView>
          <View style={styles.rootView}>
            <SwipeableFlatList
              data={favData}
              renderItem={renderFavData}
              keyExtractor={extractItemKey}
              maxSwipeDistance={60}
              shouldBounceOnMount={true}
              renderQuickActions={({index, item}) => renderQuickDelete(index, item)}
              scrollEnabled={false}
            />
          </View>
        </ScrollView>
      )}
      <Loader isLoading={isLoading} />
    </AppContainer>
  )
}

export default FavoriteListScreen
