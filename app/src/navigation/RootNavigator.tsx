import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import VideoPlayerScreen from "../screens/VideoPlayerScreen";
import WebViewScreen from "../screens/WebViewScreen";
import { RootStackParamList } from "../types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator(): React.ReactNode {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="WebView"
        component={WebViewScreen}
        options={{ title: "WebView" }}
      />
      <Stack.Screen
        name="VideoPlayer"
        component={VideoPlayerScreen}
        options={{ title: "Video Player" }}
      />
    </Stack.Navigator>
  );
}
