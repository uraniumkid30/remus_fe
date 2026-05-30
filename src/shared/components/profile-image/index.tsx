import {camera} from '@assets/svgs/SvgConstants';
import React, {useState} from 'react';
import {ActivityIndicator, Image, TouchableOpacity, View} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import {SvgXml} from 'react-native-svg';
import {showMessage} from 'react-native-flash-message';
import styles from './styles';
import {ProfileImageUpload} from '@assets/images';
import {useAppDispatch, useAppSelector} from '@shared/state/store.ts';
import {authService} from '@services/authService';
import {setProfile} from '@features/profile/slices/profileSlice';

const MAX_FILE_SIZE = 1048576; // 1MB

const ProfileImage = ({
  showCamera = true,
  borderColor,
  borderWidth,
}: {
  showCamera?: boolean;
  borderColor?: string;
  borderWidth?: number;
}) => {
  const dispatch = useAppDispatch();
  const profileData = useAppSelector(state => state.profile.data);
  const [imageUri, setImageUri] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const uploadImage = async (asset: {
    uri?: string;
    fileName?: string;
    type?: string;
  }) => {
    const email = profileData?.email;
    if (!email) {
      showMessage({
        message: 'Could not upload',
        description: 'Your account email is missing. Please try again later.',
        type: 'warning',
      });
      return;
    }

    setIsUploading(true);
    try {
      await authService.uploadImage({
        uri: asset.uri!,
        email,
        fileName: asset.fileName,
        type: asset.type,
      });

      // Refresh the profile so the stored picture reflects what the backend saved.
      const {data} = await authService.getProfile();
      const savedPicture = data?.user?.profile?.profile_picture;
      if (savedPicture) {
        dispatch(setProfile({profile_picture: savedPicture}));
      }

      showMessage({
        message: 'Profile picture updated',
        type: 'success',
      });
    } catch (error) {
      // Revert the local preview if the upload failed.
      setImageUri('');
      showMessage({
        message: 'Upload failed',
        description: 'Could not save your profile picture. Please try again.',
        type: 'danger',
      });
    } finally {
      setIsUploading(false);
    }
  };

  const selectImage = () => {
    if (isUploading) {
      return;
    }
    launchImageLibrary({mediaType: 'photo'}, response => {
      if (
        !response.didCancel &&
        !response.errorCode &&
        response.assets &&
        response.assets.length > 0
      ) {
        const asset = response.assets[0];
        if (asset.fileSize && asset.fileSize > MAX_FILE_SIZE) {
          showMessage({
            message: 'File too large',
            description: 'Please select an image smaller than 1MB.',
            type: 'warning',
          });
          return;
        }
        if (asset.uri) {
          setImageUri(asset.uri);
          uploadImage(asset);
        }
      }
    });
  };

  const displaySource = imageUri
    ? {uri: imageUri}
    : profileData?.profile_picture
    ? {uri: profileData.profile_picture}
    : ProfileImageUpload;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={selectImage}
        disabled={isUploading}
        style={[
          styles.profileContainer,
          borderColor && {borderColor},
          borderWidth !== undefined && {borderWidth},
        ]}>
        <Image source={displaySource} style={styles.profileImage} />
        {isUploading && (
          <View style={styles.uploadingOverlay}>
            <ActivityIndicator color="#fff" />
          </View>
        )}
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
