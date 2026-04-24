import { Stack } from "expo-router";
import { FaceDetectionProvider } from "@infinitered/react-native-mlkit-face-detection";
import '../global.css'

export default function RootLayout() {
  return (
    <FaceDetectionProvider>
      <Stack screenOptions={{
        headerShown: false
      }}>
        <Stack.Screen name="index"/>
      </Stack>
      {/* <FaceDetect/> */}
    </FaceDetectionProvider>
  );
}
