import {
  AppText,
  CartButtonWithIndicator,
  Spacer,
  ProductGridList,
} from '@app/components';
import {FlexContainer, PaddingContainer} from '@app/containers';
import {useCartStore} from '@app/store';
import {AppScreensParamsList, ProductType} from '@app/types';
import {AppColors} from '@app/utils';
import {
  showProductAddedToast,
  showProductRemovedToast,
} from '@app/utils/functions';
import {SearchIcon, AiIcon} from '@assets/svg';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import React, {useEffect, useState, useRef} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  TouchableOpacity,
  Animated,
  Image,
} from 'react-native';
import { auth, db } from '../firebase/config';
import { collection, onSnapshot } from "firebase/firestore";
import Swiper from "react-native-swiper";

type HomeScreenProps = BottomTabScreenProps<AppScreensParamsList, 'HomeScreen'>;

export default ({navigation}: HomeScreenProps): JSX.Element => {
  const [productList, setProductList] = useState<ProductType[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ProductType[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [userName, setUserName] = useState<string>(''); 
  const animationValue = useRef(new Animated.Value(0)).current;

  const sliderImages = [
    require("../../assets/images/banner1.jpg"),
    require("../../assets/images/banner2.jpg"),
    require("../../assets/images/banner3.jpg"),
  ];

  const store = useCartStore();

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setUserName(user.displayName || user.email?.split('@')[0] || 'User');
    }
  }, []);

  // ✅ Real-time listener for products
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const products: ProductType[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title,
          description: data.description,
          price: data.price,
          images: data.images || [],
          category: data.category,
          stock: data.stock,
          isFavorite: store.favorites.some(fav => fav.id === doc.id),
          brand: '',
          thumbnail: data.images?.[0] || '',
        };
      });
      setProductList(products);
      setFilteredProducts(products); // initially show all
    });

    return () => unsubscribe();
  }, [store.favorites]);

  // ✅ Search filter
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredProducts(productList);
    } else {
      const lower = searchQuery.toLowerCase();
      const results = productList.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower) ||
          p.category?.toLowerCase().includes(lower)
      );
      setFilteredProducts(results);
    }
  }, [searchQuery, productList]);

  const navigateToProductDetails = (product: ProductType) => {
    navigation.navigate('ProductDetails', {product});
  };

  const handleOnAddToCart = (
    product: ProductType,
    isProductInCart: boolean,
  ) => {
    if (isProductInCart) {
      store.removeFromCart(Number(product.id));
      showProductRemovedToast(product.title);
    } else {
      showProductAddedToast(product.title);
      store.addToCart(product, 1);
    }
  };

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animationValue, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(animationValue, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [animationValue]);

  const translateY = animationValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 15],
  });

  const ListHeaderComponent = (
    <>
      <View style={styles.extendedHeader}>
        <Spacer space={27} />
        <FlexContainer position="rowBetween" direction="row">
          <AppText style={{fontSize: 22}} color="PureWhite" fontFamily="ManropeSemiBold">
            Hey, {userName} 👋
          </AppText>
          <CartButtonWithIndicator
            quantity={store.cart.length || 0}
            onPress={() => navigation.navigate('Cart')}
          />
        </FlexContainer>
        <AppText style={{fontSize: 14}} color="PureWhite" fontFamily="ManropeSemiBold">
          Welcome back!
        </AppText>
        <Spacer space={18} />
        <View style={styles.searchInput}>
          <SearchIcon height={18} width={18} />
          <Spacer space={12} between />
          <TextInput
            style={styles.textInput}
            placeholderTextColor={AppColors.GreyLightest}
            placeholder="Search Products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>
      <Spacer space={15} />

      <View style={styles.sliderContainer}>
        <Swiper
          autoplay
          autoplayTimeout={5}
          showsPagination={true}
          dotStyle={styles.dot}
          activeDotStyle={styles.activeDot}
        >
          {sliderImages.map((img, index) => (
            <Image key={index} source={img} style={styles.sliderImage} />
          ))}
        </Swiper>
      </View>

      <Spacer space={27} />

      <PaddingContainer style={{paddingVertical: 0}}>
        <AppText fontSize="regular">
          {searchQuery && filteredProducts.length === 0
            ? `No products found for "${searchQuery}"`
            : "Recommended Products"}
        </AppText>
        <Spacer space={20} />
      </PaddingContainer>
    </>
  );

  return (
    <View style={styles.container}>
      <ProductGridList
        ListHeaderComponent={ListHeaderComponent}
        productList={filteredProducts}
        onAddToCart={handleOnAddToCart}
        onProductPress={navigateToProductDetails}
      />

      <Animated.View
        style={[
          styles.floatingButtonContainer,
          {transform: [{translateY}]},
        ]}>
        <TouchableOpacity
          onPress={() => navigation.navigate('AiScreen')}
          style={styles.floatingButton}
          activeOpacity={0.8}>
          <AiIcon fill={AppColors.PureWhite} height={24} width={24} />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  extendedHeader: {
    backgroundColor: AppColors.PrimaryBlue,
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  container: {
    flex: 1,
    backgroundColor: AppColors.PureWhite,
  },
  searchInput: {
    borderRadius: 50,
    backgroundColor: "#00000020",
    paddingHorizontal: 28,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInput: {
    height: 56,
    flex: 1,
    color: AppColors.PureWhite,
  },
  sliderContainer: {
    height: 200,
    borderRadius: 15,
    overflow: "hidden",
    marginHorizontal: 15,
  },
  sliderImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  dot: {
    backgroundColor: "#ccc",
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 3,
  },
  activeDot: {
    backgroundColor: AppColors.PrimaryBlue,
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 3,
  },
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    zIndex: 10,
  },
  floatingButton: {
    backgroundColor: AppColors.PrimaryBlue,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
});
