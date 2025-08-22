import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import {NavigationContainer} from '@react-navigation/native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'

import Screen from '../helper/Screen'
import BottomBar from '../components/BottomBar'

import * as View from '../screens'
import Const from '../helper/Const'

const Stack = createNativeStackNavigator()

const BottomTab = createBottomTabNavigator()

const BottomTabView = () => {
  return (
    <BottomTab.Navigator
      tabBar={(props) => <BottomBar {...props} />}
      screenOptions={{headerShown: false}}
    >
      <BottomTab.Screen name={Screen.HomeScreen} component={View.HomeScreen} />
      <BottomTab.Screen name={Screen.CartScreen} component={View.CartScreen} />
      <BottomTab.Screen name={Screen.NotifyScreen} component={View.NotifyScreen} />
      <BottomTab.Screen name={Screen.ProfileScreen} component={View.ProfileScreen} />
    </BottomTab.Navigator>
  )
}

const AuthScreens = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={Screen.InitialScreen} component={View.InitialScreen} />
      <Stack.Screen name={Screen.LoginScreen} component={View.LogInScreen} />
      <Stack.Screen name={Screen.SignupScreen} component={View.SignupScreen} />
    </Stack.Navigator>
  )
}

const AppNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{headerShown: false}}
        initialRouteName={Const.isLogin ? Screen.ManageCart : Screen.Auth}
      >
        <Stack.Screen name={Screen.Auth} component={AuthScreens} />
        <Stack.Screen name={Screen.ManageCart} component={BottomTabView} />
        <Stack.Screen name={Screen.ViewListScreen} component={View.ViewList} />
        <Stack.Screen name={Screen.ProductDetailScreen} component={View.ProductDetail} />
        <Stack.Screen name={Screen.PersonDetailScreen} component={View.PersonDetailScreen} />
        <Stack.Screen name={Screen.FavoriteScreen} component={View.FavoriteListScreen} />
        <Stack.Screen name={Screen.PrivacyPolicyScreen} component={View.PrivacyPolicy} />
        <Stack.Screen name={Screen.FAQsScreen} component={View.FAQsScreen} />
        <Stack.Screen name={Screen.TrackOrderScreen} component={View.TrackOrderScreen} />
        <Stack.Screen name={Screen.MapScreen} component={View.MapScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
export default AppNavigation
