import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useCameraPermissions } from 'expo-camera';
import QRCodeScanner from './QRScanner';
import { useNavigation } from '@react-navigation/native';

const QrcodeCameraScreen = () => {
    const [scannedData, setScannedData] = useState('');
    const [isScanning, setIsScanning] = useState(true);
    const [permission, requestPermission] = useCameraPermissions();
    const Navigation = useNavigation();

    if (!permission) {
        return <View style={styles.container} />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text style={styles.centerText}>Camera permission is required</Text>
                <Button title="Request Permission" onPress={requestPermission} />
            </View>
        );
    }

    const onSuccess = (code) => {
        setScannedData(code.value);
        setIsScanning(false);
        Navigation.navigate('Your Problem');
    };

    return (
        <View>
            {isScanning && <QRCodeScanner onSuccess={onSuccess} />}
            {scannedData ? <Text style={styles.scannedText}>Scanned: {scannedData}</Text> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
    },
    centerText: {
        fontSize: 18,
        color: '#777',
        marginBottom: 10,
    },
    scannedText: {
        marginTop: 20,
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        paddingHorizontal: 20,
    },
});

export default QrcodeCameraScreen;
