import React from 'react';
import {View} from 'react-native';
import Modal from 'react-native-modal';
import styles from './styles';

export interface BottomSheetProps {
  content: any;
  show?: boolean;
  dropPress?: () => void;
  afterHide?: () => void;
  disableBackdropPress?: boolean;
  status?: string;
}

const BottomSheet: React.FC<BottomSheetProps> = ({
  content,
  show,
  dropPress,
  afterHide,
  disableBackdropPress = false,
  status,
}) => {
  const handleClose = () => {
    if (dropPress) {
      dropPress();
    }
  };

  return (
    <Modal
      isVisible={show}
      avoidKeyboard
      onBackdropPress={disableBackdropPress ? undefined : handleClose}
      onModalHide={afterHide}
      style={{margin: 0, justifyContent: 'flex-end'}}>
      <View style={styles.modalView}>
        <View
          style={[
            styles.gradientBackground,
            status === 'success'
              ? styles.successBackground
              : styles.failedBackground,
          ]}
        />
        <View>{content}</View>
      </View>
    </Modal>
  );
};

export default BottomSheet;
