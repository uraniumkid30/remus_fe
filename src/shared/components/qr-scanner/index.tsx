import React from 'react';
import {View, StyleSheet, Linking} from 'react-native';
import {Camera, CameraType} from 'react-native-camera-kit';
import Text from '@shared/components/text-component';

interface QrScannerProps {
  onScan?: (data: string) => void;
  showInstructions?: boolean;
  instructionText?: string;
}

const QrScanner = ({
  onScan,
  showInstructions = true,
  instructionText = 'Scan a QR code to proceed.',
}: QrScannerProps) => {
  const handleBarcodeScan = (event: any) => {
    const scannedData = event?.nativeEvent?.codeStringValue;
    if (scannedData) {
      if (onScan) {
        onScan(scannedData);
      } else {
        // Default behavior: open URL
        Linking.openURL(scannedData).catch(err =>
          console.error('An error occurred', err),
        );
      }
    }
  };

  return (
    <View style={styles.container}>
      {showInstructions && (
        <View style={styles.instructionContainer}>
          <Text style={styles.instructionText}>{instructionText}</Text>
        </View>
      )}
      <Camera
        style={styles.camera}
        cameraType={CameraType.Back}
        scanBarcode={true}
        onReadCode={handleBarcodeScan}
        showFrame={true}
        laserColor="rgba(255, 255, 255, 0.5)"
        frameColor="white"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  instructionContainer: {
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
  },
  instructionText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
  },
  camera: {
    flex: 1,
  },
});

export default QrScanner;
