import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { CameraView, CameraType } from 'expo-camera';
import { useState, useRef } from "react";
import * as MediaLibrary from 'expo-media-library';
import { Ionicons } from '@expo/vector-icons';
import { router } from "expo-router";



export default function Camera() {
    const [facing, setFacing] = useState<CameraType>('back');
    const [image, setImage] = useState<string | null>(null);
    const cameraRef = useRef<CameraView>(null);


    function toggleCameraFacing() {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    }

    async function takePicture() {
        if (cameraRef.current) {
            const photo = await cameraRef.current.takePictureAsync();
            setImage(photo.uri);
            router.push({
                pathname: './editor',
                params: { imageUri: photo.uri }
            });
        }
    }

    return (
        <View style={styles.container}>
            <CameraView style={styles.camera} facing={facing} ref={cameraRef} />
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={() => takePicture()}><Ionicons name="camera" size={80}  style={styles.cameraIcon} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
                    <Text style={styles.text}>Flip Camera</Text>
                </TouchableOpacity>
            </View>
        </View>


    );

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    camera: {
        flex: 1,
    },
    buttonContainer: {
        padding: 16,
    },
    button: {
        backgroundColor: '#1E40AF',
        padding: 12,
        borderRadius: 8,
        marginBottom: 16,
        alignItems: 'center',
    },
    text: {
        color: 'white',
        textAlign: 'center',
    },
    cameraIcon: {
        color: 'white',
        textAlign: 'center',
        marginBottom: 10,
    }
});
