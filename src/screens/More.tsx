import React, { useState } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  View,
  Modal,
  ScrollView,
} from "react-native";
import { AppText } from "@app/components";
import { FlexContainer, MainContainer } from "@app/containers";
import { AppColors } from "@app/utils";
import { auth } from "../firebase/config";
import { signOut } from "firebase/auth";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Toast from "react-native-toast-message";

type MoreScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

export default function MoreScreen({ navigation }: MoreScreenProps): JSX.Element {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalContent, setModalContent] = useState("");

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Toast.show({
        type: "success",
        text1: "Logged Out ✅",
        text2: "You have been logged out successfully.",
      });
      navigation.replace("LoginScreen");
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Logout Failed ❌",
        text2: error.message,
      });
    }
  };

  const openModal = (title: string, content: string) => {
    setModalTitle(title);
    setModalContent(content);
    setModalVisible(true);
  };

  return (
    <MainContainer backgroundColor={AppColors.PureWhite} fillHeight>
      <FlexContainer fillHeight>
        <AppText fontSize="large" style={styles.header}>
          Settings Page
        </AppText>

        <View style={styles.menuContainer}>
          {/* Help */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() =>
              openModal("Help", "If you can't find what you're looking for, please contact our support clicking on the Support menu on the bottom navigation bar, Thank you")
            }
          >
            <AppText style={styles.menuText}>📖 Help</AppText>
          </TouchableOpacity>

          {/* Terms & Conditions */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() =>
              openModal(
                "Terms and Conditions",
                "These are the terms and conditions of using this app. You must agree to them to continue. (Add more detailed content here...)"
              )
            }
          >
            <AppText style={styles.menuText}>📜 Terms and Conditions</AppText>
          </TouchableOpacity>

          {/* Refund Policy */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() =>
              openModal(
                "Refund Policy",
                "Our refund policy is as follows: if you are not satisfied, you may request a refund within 7 days. (Add more detailed policy text here...)"
              )
            }
          >
            <AppText style={styles.menuText}>💳 Refund Policy</AppText>
          </TouchableOpacity>

          {/* Logout */}
          <TouchableOpacity
            style={[styles.menuItem, styles.logout]}
            onPress={handleLogout}
          >
            <AppText style={styles.menuText2}>🚪 Logout</AppText>
          </TouchableOpacity>
        </View>
      </FlexContainer>

      {/* ✅ Scrollable Modal for long content */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <AppText fontSize="large" style={styles.modalTitle}>
              {modalTitle}
            </AppText>
            <ScrollView style={styles.scrollContent}>
              <AppText style={styles.modalText}>{modalContent}</AppText>
            </ScrollView>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <AppText style={styles.closeText}>Close</AppText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </MainContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginVertical: 20,
    textAlign: "center",
    fontWeight: "700",
  },
  menuContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  menuItem: {
    backgroundColor: "#f2f2f2",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 15,
  },
  menuText: {
    fontSize: 16,
  },
  menuText2: {
    fontSize: 16,
    color: "#fff",
  },
  logout: {
    backgroundColor: "#750404",
    alignItems: "center",
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    maxHeight: "80%",
  },
  modalTitle: {
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 15,
  },
  scrollContent: {
    marginBottom: 20,
  },
  modalText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#444",
  },
  closeButton: {
    alignSelf: "center",
    backgroundColor: AppColors.PrimaryBlue,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  closeText: {
    color: "#fff",
    fontWeight: "600",
  },
});
