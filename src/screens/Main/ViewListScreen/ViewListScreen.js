import {Alert, View} from 'react-native'

import {ShopData} from '../../../components/ShopData'
import {styles} from './ViewListScreenStyle'
import HeaderBar from '../../../components/HeaderBar'
import ShopList from '../../../components/ShopList'
import {useNavigation} from '@react-navigation/native'
import AppContainer from '../../../components/AppContainer'
import {useEffect, useState} from 'react'
import {getAllProduct} from '../../../firebase/http'
import Loader from '../../../components/Loader'

const ViewList = () => {
  const [shopData, setShopData] = useState()
  const [isLoading, setIsLoading] = useState()

  const getProductList = async () => {
    const product = await getAllProduct().catch((error) => {
      Alert.alert('Error', error)
    })

    setShopData(product)
  }
  useEffect(() => {
    getProductList()
  }, [])
  const navigation = useNavigation()
  return (
    <>
      <AppContainer>
        <View style={styles.headerBg}>
          <HeaderBar isShowBack={true} navigation={navigation} />
        </View>
        <View style={styles.rootContainer}>
          <ShopList shopList={shopData} />
        </View>
        <Loader isLoading={isLoading} />
      </AppContainer>
    </>
  )
}

export default ViewList
