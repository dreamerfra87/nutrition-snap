import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Button, Image, ActivityIndicator, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { analyzeFoodImage } from './services/nutritionService';

export default function App() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const pickImage = async () => {
    // Request permission
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
      setResult(null); // Clear previous results
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera permissions!');
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!image || !image.base64) return;

    setLoading(true);
    try {
      const data = await analyzeFoodImage(image.base64);
      setResult(data);
    } catch (error) {
      alert('Failed to analyze image. Check API Key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>AI Nutrition Snapper 📸</Text>
        <Text style={styles.subtitle}>Snap your meal, get instant macros & TCM tips.</Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.button} onPress={pickImage}>
            <Text style={styles.buttonText}>🖼️ Pick Photo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.primaryButton]} onPress={takePhoto}>
            <Text style={styles.buttonText}>📷 Take Photo</Text>
          </TouchableOpacity>
        </View>

        {image && (
          <View style={styles.previewContainer}>
            <Image source={{ uri: image.uri }} style={styles.image} />
            
            {!result && !loading && (
              <TouchableOpacity style={[styles.button, styles.analyzeButton]} onPress={handleAnalyze}>
                <Text style={styles.analyzeButtonText}>✨ Analyze Meal</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {loading && <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 20 }} />}

        {result && (
          <View style={styles.resultCard}>
            <Text style={styles.dishName}>{result.dishName || 'Unknown Dish'}</Text>
            <Text style={styles.calories}>{result.calories} kcal</Text>
            
            <View style={styles.macroRow}>
              <Text style={styles.macro}>🥩 {result.protein} Protein</Text>
              <Text style={styles.macro}>🍞 {result.carbs} Carbs</Text>
              <Text style={styles.macro}>🥑 {result.fat} Fat</Text>
            </View>

            <View style={styles.tcmBox}>
              <Text style={styles.tcmTitle}>🌿 TCM Insight:</Text>
              <Text style={styles.tcmText}>{result.tcmTip}</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 15,
  },
  button: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    elevation: 2,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 15,
    marginBottom: 20,
  },
  previewContainer: {
    alignItems: 'center',
  },
  analyzeButton: {
    backgroundColor: '#34C759',
    borderColor: '#34C759',
    width: 200,
    alignItems: 'center',
  },
  analyzeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    marginTop: 20,
    elevation: 3,
  },
  dishName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  calories: {
    fontSize: 18,
    color: '#E65100',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  macroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  macro: {
    fontSize: 14,
    color: '#555',
  },
  tcmBox: {
    backgroundColor: '#F1F8E9',
    padding: 15,
    borderRadius: 10,
  },
  tcmTitle: {
    fontWeight: 'bold',
    color: '#33691E',
    marginBottom: 5,
  },
  tcmText: {
    color: '#33691E',
    fontStyle: 'italic',
  },
});
