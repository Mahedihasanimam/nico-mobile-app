import { CameraView } from 'expo-camera';
import { View, Text } from 'react-native';

function QRCodeScanner({ onSuccess }) {
  return (
    <CameraView
      style={{ height: 500, width: 500 }}
      facing="back"
      onBarcodeScanned={(result) => {
        onSuccess({ value: result.data });
      }}
      barcodeScannerSettings={{
        barcodeTypes: ['qr'],
      }}
    />
  );
}

export default QRCodeScanner;
