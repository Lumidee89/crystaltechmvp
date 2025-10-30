import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import { AppColors } from "@app/utils";
import { AppText, Spacer } from "@app/components";
import {
  BarChart,
  PieChart,
} from "react-native-chart-kit";

export default function AnalyticsScreen() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const usersSnap = await getDocs(collection(db, "users"));
        const productsSnap = await getDocs(collection(db, "products"));

        setTotalUsers(usersSnap.size);
        setTotalProducts(productsSnap.size);
      } catch (err) {
        console.error("Error fetching analytics:", err);
      }
    };

    fetchAnalytics();
  }, []);

  const screenWidth = Dimensions.get("window").width;

  return (
    <ScrollView style={styles.container}>
      <AppText fontSize="large" style={styles.header}>
        📊 Analytics Dashboard
      </AppText>
      <Spacer space={20} />

      {/* Bar Chart */}
      <Text style={styles.chartTitle}>Users vs Products</Text>
      <BarChart
        data={{
            labels: ["Users", "Products"],
            datasets: [{ data: [totalUsers, totalProducts] }],
        }}
        width={screenWidth - 30}
        height={220}
        yAxisLabel=""
        yAxisSuffix=""   // 👈 Add this line to satisfy typings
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

      {/* Pie Chart */}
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.PureWhite,
    padding: 15,
  },
  header: {
    textAlign: "center",
    fontWeight: "700",
    fontSize: 20,
    marginTop: 10,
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
});
