type AppScreensParamsList = {
  HomeScreen: undefined;
  CategoriesScreen: undefined;
  FavoritesScreen: undefined;
  MoreScreen: undefined;
  ProductDetails: {product: ProductType};
  Cart: undefined;
  AiScreen: undefined;
  BottomNavBar: undefined;
  Onboarding1: undefined;
  Onboarding2: undefined;
  Onboarding3: undefined;
  LoginScreen: undefined;
  RegisterScreen: undefined;
  AppLoader: undefined;
  CheckoutScreen: { totalAmount: number; cart: { product: ProductType; quantity: number }[] };
  AdminDashboard: undefined;
  AddProductScreen: undefined;
  AnalyticsScreen: undefined;
};

type ProductType = {
  id: string;
  title: string;
  description: string;
  price: number;
  discountPercentage?: number;
  rating?: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  isFavorite: boolean;
};

type ProductsList = ProductType[];

export type {AppScreensParamsList, ProductType, ProductsList};
