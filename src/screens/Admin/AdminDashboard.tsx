import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
  Dimensions,
} from "react-native";
import { collection, onSnapshot } from "firebase/firestore";
import { db, auth } from "../../firebase/config";
import { AppColors } from "@app/utils";
import { Spacer, AppText } from "@app/components";
import { FlexContainer } from "@app/containers";
import { BarChart, PieChart } from "react-native-chart-kit";

type AdminDashboardProps = {
  navigation: any;
};

export default function AdminDashboard({ navigation }: AdminDashboardProps) {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);
  const [adminName, setAdminName] = useState("");
  const animationValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setAdminName(user.displayName || user.email?.split("@")[0] || "Admin");
    }
  }, []);

  // ✅ Real-time updates from Firestore
  useEffect(() => {
    const unsubUsers = onSnapshot(collection(db, "users"), (snapshot) => {
      setTotalUsers(snapshot.size);
    });

    const unsubProducts = onSnapshot(collection(db, "products"), (snapshot) => {
      setTotalProducts(snapshot.size);
    });

    // Cleanup listeners when unmounted
    return () => {
      unsubUsers();
      unsubProducts();
    };
  }, []);

  // Floating button animation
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
      ])
    ).start();
  }, [animationValue]);

  const translateY = animationValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 15],
  });

  const screenWidth = Dimensions.get("window").width;

  return (
    <View style={styles.container}>
      {/* ✅ Extended Header */}
      <View style={styles.extendedHeader}>
        <Spacer space={27} />
        <FlexContainer position="rowBetween" direction="row">
          <AppText
            style={{ fontSize: 22 }}
            color="PureWhite"
            fontFamily="ManropeSemiBold"
          >
            Hey, {adminName} 👋
          </AppText>
        </FlexContainer>
        <AppText
          style={{ fontSize: 14 }}
          color="PureWhite"
          fontFamily="ManropeSemiBold"
        >
          Welcome back, Admin!
        </AppText>
        <Spacer space={18} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* 📊 Inline Analytics */}
        <Text style={styles.chartTitle}>Users vs Products</Text>
        <BarChart
          data={{
            labels: ["Users", "Products"],
            datasets: [{ data: [totalUsers, totalProducts] }],
          }}
          width={screenWidth - 30}
          height={220}
          yAxisLabel=""
          yAxisSuffix=""
          chartConfig={{
            backgroundColor: "#fff",
            backgroundGradientFrom: "#f5f5f5",
            backgroundGradientTo: "#e0e0e0",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          }}
          style={styles.chart}
        />
        <Spacer space={30} />

        <Text style={styles.chartTitle}>Distribution</Text>
        <PieChart
          data={[
            {
              name: "Users",
              population: totalUsers,
              color: "#4cafef",
              legendFontColor: "#333",
              legendFontSize: 14,
            },
            {
              name: "Products",
              population: totalProducts,
              color: "#ff9800",
              legendFontColor: "#333",
              legendFontSize: 14,
            },
          ]}
          width={screenWidth - 30}
          height={220}
          chartConfig={{
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          }}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
        />

        {/* Navigation Buttons */}
        <Spacer space={30} />
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("AddProductScreen")}
        >
          <Text style={styles.buttonText}>➕ Add Product</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Floating Button */}
      <Animated.View
        style={[styles.floatingButtonContainer, { transform: [{ translateY }] }]}
      >
        <TouchableOpacity
          onPress={() => console.log("Floating Admin Action")}
          style={styles.floatingButton}
          activeOpacity={0.8}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>⚡</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: AppColors.PureWhite },
  extendedHeader: {
    backgroundColor: AppColors.PrimaryBlue,
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  chart: {
    borderRadius: 12,
    marginVertical: 10,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    textAlign: "center",
  },
  button: {
    backgroundColor: AppColors.PrimaryBlue,
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
  floatingButtonContainer: {
    position: "absolute",
    bottom: 20,
    right: 20,
    zIndex: 10,
  },
  floatingButton: {
    backgroundColor: AppColors.PrimaryBlue,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
});
