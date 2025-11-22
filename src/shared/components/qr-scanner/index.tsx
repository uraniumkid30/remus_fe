import React from 'react';
import { View, StyleSheet, Linking, Dimensions } from 'react-native';
import { Camera, CameraType } from 'react-native-camera-kit';
import Text from '@shared/components/text-component';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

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
  const [scanned, setScanned] = React.useState(false);

  const handleBarcodeScan = (event: any) => {
    console.log('Scan event triggered:', event);

    // Try multiple possible event structures
    const scannedData = event?.nativeEvent?.codeStringValue || event?.data || event;

    console.log('Scanned data:', scannedData);


    if (scannedData && !scanned) {
      setScanned(true);

      if (onScan) {
        onScan(scannedData);
      } else {
        // Default behavior: open URL
        Linking.openURL(scannedData).catch(err =>
          console.error('An error occurred', err),
        );
      }

      // Reset after 2 seconds to allow scanning again
      setTimeout(() => setScanned(false), 2000);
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
        laserColor="red"
        frameColor="white"
        scanThrottleDelay={1000}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: SCREEN_HEIGHT * 0.7,
    backgroundColor: '#fff',
  },
  instructionContainer: {
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  instructionText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
  },
  camera: {
    width: '100%',
    height: '100%',
  },
});

export default QrScanner;
