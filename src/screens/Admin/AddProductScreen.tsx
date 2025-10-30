import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config";
import { AppColors } from "@app/utils";
import Toast from "react-native-toast-message";

export default ({ navigation }: any) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Just pick and preview image (don’t save yet)
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImages((prev) => [...prev, result.assets[0].uri]); // add new image to state
    }
  };

  // ✅ Save product with details + selected image URIs
  const handleAddProduct = async () => {
    if (!title || !price || images.length === 0) {
      Toast.show({
        type: "error",
        text1: "Missing Fields",
        text2: "Please fill in all required fields",
      });
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, "products"), {
        title,
        description,
        price: parseFloat(price),
        images, // save local URIs array
        category,
        stock: 100,
        createdAt: serverTimestamp(),
      });

      Toast.show({
        type: "success",
        text1: "Product Added 🎉",
        text2: `${title} has been added successfully.`,
      });

      // Reset form
      setTitle("");
      setDescription("");
      setPrice("");
      setImages([]);
      setCategory("");
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Add New Product</Text>

      <TextInput
        style={styles.input}
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Price"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Category"
        value={category}
        onChangeText={setCategory}
      />

      {/* Image Picker */}
      <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
        <Text style={{ color: AppColors.PrimaryBlue, fontWeight: "600" }}>
          {images.length > 0 ? "Add More Images" : "Pick Images"}
        </Text>
      </TouchableOpacity>

      {/* Preview Selected Images */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 15 }}
      >
        {images.map((uri, index) => (
          <Image
            key={index}
            source={{ uri }}
            style={{
              width: 100,
              height: 100,
              marginRight: 10,
              borderRadius: 8,
            }}
          />
        ))}
      </ScrollView>

      <TouchableOpacity
        style={styles.button}
        onPress={handleAddProduct}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Add Product</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  imagePicker: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: AppColors.PrimaryBlue,
    marginBottom: 12,
    alignItems: "center",
  },
  button: {
    backgroundColor: AppColors.PrimaryBlue,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});
