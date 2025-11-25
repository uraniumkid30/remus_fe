import React, { useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import * as ImagePicker from 'react-native-image-picker';
import { styles } from './styles';

const UploadIDCard = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const pickImage = () => {
    ImagePicker.launchImageLibrary(
      { mediaType: 'photo', selectionLimit: 1 },
      response => {
        if (response.assets?.length) {
          setSelectedImage(response.assets[0].uri || null);
        }
      },
    );
  };

  return (
    <View style={styles.container}>
      <Text className="text-accent text-lg mb-2 font-bold">Upload ID Card</Text>

      <Pressable onPress={pickImage} style={styles.uploadBox}>
        {/* No image uploaded */}
        {!selectedImage && (
          <View className="items-center">
            <View style={styles.plusCircle}>
              <Text className="text-accent text-4xl">+</Text>
            </View>

            <Text className="mt-4 text-black">Upload proof here</Text>
            <Text className="text-gray-400 mt-2 text-xs">
              Only PDF JPG & PNG are accepted
            </Text>
          </View>
        )}

        {/* Image uploaded */}
        {selectedImage && (
          <Image
            source={{ uri: selectedImage }}
            style={styles.image}
            resizeMode="contain"
          />
        )}
      </Pressable>
    </View>
  );
};

export default UploadIDCard;
