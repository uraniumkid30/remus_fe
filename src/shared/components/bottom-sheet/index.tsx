import {useIsFocused} from '@react-navigation/native';
import React, {FC, useEffect, useState} from 'react';
import {View} from 'react-native';
import Modal from 'react-native-modal';
import styles from './styles';
export interface BottomSheetProps {
  content: any;
  show?: boolean;
  dropPress?: () => void;
  afterHide?: () => void;
  disableBackdropPress?: boolean;
  status?: string
}

const BottomSheet: React.FC<BottomSheetProps> = ({
  content,
  show,
  dropPress,
  afterHide,
  disableBackdropPress = false,
  status
}) => {
  const [isVisible, setIsVisible] = useState(show);
  useEffect(() => {
    setIsVisible(show);
  }, [show]);

  const handleClose = () => {
    console.log('Closing modal');
    if (dropPress) {
      dropPress();
    }
    setIsVisible(false);
  };

  const handleModalHide = () => {
    if (afterHide) {
      afterHide();
    }
  };
  return (
    <Modal
      isVisible={isVisible}
      avoidKeyboard
      onBackdropPress={disableBackdropPress ? () => {} : handleClose}
      onModalHide={handleModalHide}>
      <View style={styles.modalView}>
        <View style={[styles.gradientBackground, status === 'success'? styles.successBackground : styles.failedBackground]} />

        <View>{content}</View>
      </View>
    </Modal>
  );
};

export default BottomSheet;
