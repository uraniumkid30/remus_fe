import React from 'react';
import { View, StyleSheet, Linking, Dimensions, PermissionsAndroid, Platform, TouchableOpacity } from 'react-native';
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
  const [hasPermission, setHasPermission] = React.useState<boolean | null>(
    Platform.OS === 'ios' ? true : null,
  );

  React.useEffect(() => {
    if (Platform.OS !== 'android') {
      return;
    }
    PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA).then(
      result => setHasPermission(result === PermissionsAndroid.RESULTS.GRANTED),
    ).catch(() => setHasPermission(false));
  }, []);

  const handleBarcodeScan = (event: any) => {
    const scannedData = event?.nativeEvent?.codeStringValue || event?.data || event;
    if (scannedData && !scanned) {
      setScanned(true);
      if (onScan) {
        onScan(scannedData);
      } else {
        Linking.openURL(scannedData).catch(err =>
          console.error('An error occurred', err),
        );
      }
      setTimeout(() => setScanned(false), 2000);
    }
  };

  if (hasPermission === null) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.permissionText}>Requesting camera permission…</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.permissionText}>Camera access denied.</Text>
        <TouchableOpacity onPress={() => Linking.openSettings()}>
          <Text style={styles.settingsLink}>Open Settings</Text>
        </TouchableOpacity>
      </View>
    );
  }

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
        barcodeFrameSize={{ width: 260, height: 260 }}
        scanThrottleDelay={500}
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
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  permissionText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 12,
  },
  settingsLink: {
    fontSize: 16,
    color: '#0099FF',
    textDecorationLine: 'underline',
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
