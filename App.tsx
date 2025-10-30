import BottomNavBar from '@app/navigation/BottomNavBar';
import {
  CartScreen,
  ProductDetailsScreen,
  Onboarding1,
  Onboarding2,
  Onboarding3,
  LoginScreen,
  RegisterScreen,
} from '@app/screens';
import { AppScreensParamsList } from '@app/types';
import { AppColors } from '@app/utils';
import {
  ManropeBold,
  ManropeMedium,
  ManropeRegular,
  ManropeSemiBold,
} from '@assets/fonts';
import { NavigationContainer } from '@react-navigation/native';
import {
  NativeStackNavigationOptions,
  createNativeStackNavigator,
} from '@react-navigation/native-stack';
import { useFonts } from 'expo-font';
import React from 'react';
import Toast from 'react-native-toast-message';

// Admin
import AddProductScreen from "@app/screens/Admin/AddProductScreen";
import AdminDashboard from '@app/screens/Admin/AdminDashboard';
import AnalyticsScreen from '@app/screens/Admin/AnalyticsScreen';

// Loader
import AppLoader from "@app/screens/AppLoader"; // ✅ create this file
import CheckoutScreen from '@app/screens/CheckoutScreen';

function App(): JSX.Element | null {
  const Stack = createNativeStackNavigator<AppScreensParamsList>();

  const [fontsLoaded] = useFonts({
    ManropeRegular,
    ManropeMedium,
    ManropeSemiBold,
    ManropeBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const screensOptions: NativeStackNavigationOptions = {
    headerShown: false,
    orientation: 'portrait',
    contentStyle: {
      backgroundColor: AppColors.PureWhite,
    },
    animation: 'slide_from_right',
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={screensOptions} initialRouteName="AppLoader">
        {/* Loader */}
        <Stack.Screen name="AppLoader" component={AppLoader} />

        {/* Onboarding Flow */}
        <Stack.Screen name="Onboarding1" component={Onboarding1} />
        <Stack.Screen name="Onboarding2" component={Onboarding2} />
        <Stack.Screen name="Onboarding3" component={Onboarding3} />

        {/* Auth Screens */}
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="RegisterScreen" component={RegisterScreen} />

        {/* Main App */}
        <Stack.Screen name="BottomNavBar" component={BottomNavBar} />
        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />

        {/* Admin Only */}
        <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
        <Stack.Screen name="AddProductScreen" component={AddProductScreen} />
        <Stack.Screen name="AnalyticsScreen" component={AnalyticsScreen} />
      </Stack.Navigator>
      <Toast />
    </NavigationContainer>
  );
}

export default App;
