import {camera} from '@assets/svgs/SvgConstants';
import React, {useState} from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import {SvgXml} from 'react-native-svg';
import styles from './styles';
import {ProfileImageUpload} from '@assets/images';

const ProfileImage = ({ showCamera = true, borderColor, borderWidth }: { showCamera?: boolean, borderColor?: string, borderWidth?: number}) => {
  const [imageUri, setImageUri] = useState('');

  // const selectImage = () => {
  //   const options = {
  //     storageOption: {
  //       path: 'images',
  //       mediaType: 'photo',
  //     },
  //     includeBase64: true,
  //   };
  //   // @ts-ignore
  //   launchImageLibrary(options, response => {
  //     // console.log('image response', response);
  //     if (response.didCancel) {
  //       // @ts-ignore
  //     } else if (response.error) {
  //       // @ts-ignore
  //     } else {
  //       // console.log('file response', response);
  //       console.log('file response', response?.assets[0]?.fileSize);
  //       if (response?.assets[0]?.fileSize > 1048576) {
  //         console.log('file too big');
  //         setErrorMessage(
  //           'File too large. Please select a file less than 1MB.',
  //         );
  //         return;
  //       }
  //       // @ts-ignore
  //       setSignature(response?.assets[0]?.base64);
  //       setBase64Image(
  //         `data:image/png;base64,${response?.assets[0]?.base64}`        );
  //     }
  //   });
  // };

  const selectImage = () => {
    launchImageLibrary({mediaType: 'photo'}, response => {
      if (
        !response.didCancel &&
        !response.errorCode &&
        response.assets &&
        response.assets.length > 0
      ) {
        setImageUri(response.assets[0].uri);
      }
    });
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={selectImage} style={[styles.profileContainer, borderColor && {borderColor}, borderWidth !== undefined && {borderWidth}]}>
        <Image
          source={imageUri ? {uri: imageUri} : ProfileImageUpload}
          style={styles.profileImage}
        />
      </TouchableOpacity>
      {showCamera && (
        <TouchableOpacity onPress={selectImage} style={styles.cameraIcon}>
          <SvgXml xml={camera} width={24} height={24} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ProfileImage;
