import React, { useState } from "react";
import {
  StyleSheet,
  TextInput,
  Alert,
  ScrollView,
  Modal,
  View,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { AppButton, AppText, Spacer } from "@app/components";
import { AppColors } from "@app/utils";
import { MainContainer } from "@app/containers";
import { useRoute, RouteProp } from "@react-navigation/native";
import { AppScreensParamsList } from "@app/types";
import { auth, db } from "../firebase/config";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import * as WebBrowser from "expo-web-browser";

type CheckoutScreenRouteProp = RouteProp<AppScreensParamsList, "CheckoutScreen">;

export default function CheckoutScreen() {
  const route = useRoute<CheckoutScreenRouteProp>();
  const { totalAmount, cart } = route.params;

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [paystackModalVisible, setPaystackModalVisible] = useState(false);

  const user = auth.currentUser;

  const handleSaveOrder = async (reference: string) => {
    try {
      await addDoc(collection(db, "orders"), {
        userId: user?.uid,
        email: user?.email,
        address,
        phone,
        cart,
        amount: totalAmount,
        paymentRef: reference,
        status: "Paid",
        createdAt: serverTimestamp(),
      });
      Alert.alert("Success ✅", "Your order has been placed successfully!");
    } catch (error: any) {
      Alert.alert("Error ❌", error.message);
    }
  };

  const payWithPaystack = async () => {
    if (!address || !phone) {
      Alert.alert("Missing Info", "Please enter address and phone.");
      return;
    }

    setPaystackModalVisible(true);

    try {
      const paystackUrl = "https://paystack.shop/pay/j3m1iby8g8"; // replace with your link

      // Open in-app browser
      const result = await WebBrowser.openBrowserAsync(paystackUrl);

      if (result.type === "cancel") {
        Alert.alert("Payment Cancelled", "You cancelled the payment.");
      } else {
        // Demo reference for testing
        const demoReference = "DEMO_REFERENCE";
        handleSaveOrder(demoReference);
      }
    } catch (err: any) {
      Alert.alert("Payment Error", err.message);
    } finally {
      setPaystackModalVisible(false);
    }
  };

  return (
    <MainContainer fillHeight>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText fontSize="large" style={styles.header}>
          Checkout
        </AppText>

        <AppText>Delivery Address</AppText>
        <TextInput
          style={styles.input}
          placeholder="Enter your delivery address"
          value={address}
          onChangeText={setAddress}
        />

        <Spacer space={20} />

        <AppText>Phone Number</AppText>
        <TextInput
          style={styles.input}
          placeholder="Enter your phone number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <Spacer space={30} />

        <AppButton onPress={payWithPaystack}>
          Pay ₦{totalAmount.toFixed(2)}
        </AppButton>
      </ScrollView>

      {/* Paystack Modal */}
      <Modal
        visible={paystackModalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setPaystackModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <ActivityIndicator size="large" color={AppColors.PrimaryBlue} />
            <Spacer space={15} />
            <AppText fontSize="medium">Processing Payment...</AppText>
            <Spacer space={25} />
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setPaystackModalVisible(false)}
            >
              {/* <AppText color={AppColors.PureWhite}>Cancel Payment</AppText> */}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </MainContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  header: {
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: AppColors.GreyLightest,
    borderRadius: 8,
    padding: 15,
    backgroundColor: AppColors.LightWhite,
    marginTop: 10,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "#00000080",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "80%",
    backgroundColor: AppColors.PureWhite,
    borderRadius: 12,
    padding: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: AppColors.PrimaryBlue,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
});
