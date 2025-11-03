import {FailedIcon, SuccessIcon} from '@assets/images';
import React from 'react';
import {Image, Pressable, Text, View} from 'react-native';
import BottomSheet from '../bottom-sheet';
import styles from './styles';

export interface StatusBottomSheetProp {
  modalVisible?: boolean;
  setModalVisible?: (visible: boolean) => void;
  status?: 'success' | 'failed' | any;
  statusMessage?: string | null;
  statusDescription?: string;
  failedPress?: () => void;
  successPress?: () => void;
  afterHide?: () => void;
  setAction: () => void
}

const StatusBottomSheet: React.FC<StatusBottomSheetProp> = ({
  modalVisible,
  setModalVisible = () => {},
  status,
  statusMessage,
  statusDescription,
  successPress,
  failedPress,
  afterHide,
  setAction,
}) => {
  const defaultMessage = status === 'sucess' ? 'Success !' : 'Failed !';
  const renderIcon = () => {
    switch (status) {
      case 'success':
        return <Image source={SuccessIcon} style={styles.imageSize} />;
      case 'failed':
        return <Image source={FailedIcon} style={styles.imageSize} />;
    }
  };
  return (
    <BottomSheet
      show={modalVisible}
      dropPress={() => setModalVisible(false)}
      afterHide={afterHide}
      status= {status}
      content={
          <View style={styles.modalContainer}>
            <Pressable onPress={setAction}>
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
            <View style={styles.submodalContainer}>
              {renderIcon()}
              <Text
                style={
                  status === 'success'
                    ? styles.successmodalText
                    : styles.failedmodalText
                }>
                {statusMessage}
              </Text>
              <Text style={styles.statusDescription}>{statusDescription}</Text>
              <Pressable onPress={() => setModalVisible(false)}>
              {status === 'failed' ? <Text style={styles.tryAgainText}>Try again</Text> : null}
              </Pressable>
            </View>
          </View>
      }
    />
  );
};

export default StatusBottomSheet;
