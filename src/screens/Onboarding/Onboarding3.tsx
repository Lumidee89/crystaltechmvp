import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { AppColors } from "@app/utils";
import AsyncStorage from "@react-native-async-storage/async-storage";
import BgImage from "@assets/images/accessories.jpg";

export default ({ navigation }: any) => {
  const handleFinishOnboarding = async () => {
    await AsyncStorage.setItem("onboardingCompleted", "true");
    navigation.replace("LoginScreen"); 
  };

  return (
    <ImageBackground source={BgImage} style={styles.background} resizeMode="cover">
      <View style={styles.overlay}>
        <Text style={styles.title}>Welcome to GadgetCommerce</Text>
        <Text style={styles.subtitle}>Discover amazing products easily.</Text>
        <TouchableOpacity style={styles.button} onPress={handleFinishOnboarding}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // padding: 20,
    backgroundColor: "rgba(0,0,0,0.4)", // optional dim overlay
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: AppColors.PureWhite,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginTop: 10,
    color: "#eee",
    textAlign: "center",
  },
  button: {
    marginTop: 30,
    backgroundColor: "#6F4E37",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});
