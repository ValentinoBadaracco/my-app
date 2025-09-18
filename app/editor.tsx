import React, { useState, useRef } from "react";
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import * as MediaLibrary from "expo-media-library";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { captureRef } from "react-native-view-shot";

export default function Editor() {
  const { imageUri } = useLocalSearchParams();
  const imageUriString = Array.isArray(imageUri) ? imageUri[0] : imageUri;

  const [filter, setFilter] = useState<"none" | "grayscale" | "sepia">("none");
  const imageRef = useRef<View>(null);

  const applyFilter = (filterName: "none" | "grayscale" | "sepia") => {
    setFilter(filter === filterName ? "none" : filterName);
  };

  const downloadImage = async () => {
    if (imageUriString && imageRef.current) {
      try {
        const { status } = await MediaLibrary.requestPermissionsAsync();
        if (status === "granted") {
          // Captura el contenedor entero (imagen + overlay del filtro)
          const uri = await captureRef(imageRef, {
            format: "jpg",
            quality: 0.9,
          });

          await MediaLibrary.createAssetAsync(uri);
          alert("¡Imagen con filtro guardada en la galería!");
        }
      } catch (error) {
        console.error("Error:", error);
        alert("Error al guardar la imagen");
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* 🎯 CONTENEDOR que se capturará */}
      <View ref={imageRef} style={styles.imageContainer}>
        <Image source={{ uri: imageUriString }} style={styles.image} />
        {filter === "grayscale" && (
          <View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: "rgba(0,0,0,0.4)" },
            ]}
          />
        )}
        {filter === "sepia" && (
          <View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: "rgba(112,66,20,0.3)" },
            ]}
          />
        )}
      </View>

      <TouchableOpacity style={styles.button} onPress={downloadImage}>
        <Ionicons name="download-outline" size={32} color="white" />
      </TouchableOpacity>

      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => applyFilter("grayscale")}
        >
          <View style={styles.circle}>
            <View style={styles.whiteHalf} />
            <View style={styles.blackHalf} />
          </View>
          <Text style={styles.filterText}>B&N</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => applyFilter("sepia")}
        >
          <View style={[styles.circle, { borderColor: "#D2691E" }]}>
            <View style={styles.whiteHalf} />
            <View style={[styles.blackHalf, { backgroundColor: "#D2691E" }]} />
          </View>
          <Text style={styles.filterText}>Sepia</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  imageContainer: {
    height: "75%",
    width: "100%",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  image: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
  },
  button: {
    backgroundColor: "#1E40AF",
    padding: 10,
    borderRadius: 8,
    width: 60,
    alignItems: "center",
    alignSelf: "flex-end",
    marginRight: 16,
    marginTop: 10,
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-start",
    padding: 16,
  },
  filterButton: {
    alignItems: "center",
    padding: 10,
  },
  circle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#fff",
  },
  whiteHalf: {
    flex: 1,
    backgroundColor: "#fff",
  },
  blackHalf: {
    flex: 1,
    backgroundColor: "#000",
  },
  filterText: {
    color: "#fff",
    marginTop: 5,
    fontSize: 12,
  },
});
