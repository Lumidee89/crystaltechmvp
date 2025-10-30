import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth, db } from "../firebase/config";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export default function AppLoader({ navigation }: any) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkState = async () => {
      try {
        const onboardingCompleted = await AsyncStorage.getItem("onboardingCompleted");

        // ✅ Check auth state
        onAuthStateChanged(auth, async (user) => {
          if (!onboardingCompleted) {
            navigation.replace("Onboarding1");
          } else if (user) {
            // check user role
            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);
            const role = docSnap.exists() ? docSnap.data().role : "user";

            if (role === "admin") {
              navigation.replace("AdminDashboard");
            } else {
              navigation.replace("BottomNavBar");
            }
          } else {
            navigation.replace("LoginScreen");
          }
          setLoading(false);
        });
      } catch (e) {
        navigation.replace("LoginScreen");
        setLoading(false);
      }
    };

    checkState();
  }, [navigation]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  return null;
}
