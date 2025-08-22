import {Image, Pressable, StyleSheet, Text, View} from 'react-native'

import {Colors} from '../helper/Colors'
import ImageFile from './ImageFile'
import Responsive from '../helper/Responsive '

import {useDispatch, useSelector} from 'react-redux'
import {decrementQty, incrementQty} from '../store/ShopProduct'
import {useEffect, useState} from 'react'
import {getProduct, removeProduct} from '../firebase/http'

const QuantityBtn = ({quantity, onQtyChange, productId, isCart}) => {
  const incrStock = () => {
    if (quantity < 10) {
      onQtyChange(quantity + 1)
    }
  }
  const decrStock = async () => {
    if (quantity >= 1) {
      onQtyChange(quantity - 1)
    }
  }

  const checkRemoveQty = (id) => {
    // if (Quantity[id]?.Qty === 1) {
    // dispatch(removeProduct(id))
    // } else {
    //   dispatch(decrementQty(id))
    // }
  }

  return (
    <View style={styles.rootContainer}>
      <Pressable
        style={styles.leftRightBtn}
        onPress={() => decrStock(productId)}
        android_ripple={{color: Colors.grayDD}}
      >
        <Image source={ImageFile.minusImg} style={styles.plusMinus} resizeMode="contain" />
      </Pressable>
      <Text style={styles.incrementTxt}> {quantity}</Text>
      <Pressable
        style={styles.leftRightBtn}
        onPress={() => incrStock()}
        android_ripple={{color: Colors.grayDD}}
      >
        <Image source={ImageFile.plusImg} style={styles.plusMinus} resizeMode="contain" />
      </Pressable>
    </View>
  )
}

export default QuantityBtn

const styles = StyleSheet.create({
  rootContainer: {
    flexDirection: 'row',
    marginLeft: Responsive.scale(20),
    backgroundColor: Colors.grayEE,
    overflow: 'hidden',
    borderRadius: Responsive.moderateScale(20),
    justifyContent: 'center',
    alignItems: 'center'
  },

  leftRightBtn: {
    height: Responsive.verticalScale(30),
    width: Responsive.scale(35),
    justifyContent: 'center',
    alignItems: 'center'
  },
  incrementTxt: {
    textAlign: 'center',
    marginTop: Responsive.scale(3),
    fontSize: Responsive.moderateScale(14),
    color: Colors.black
  },
  plusMinus: {
    height: Responsive.verticalScale(10),
    width: Responsive.scale(10)
  }
})
