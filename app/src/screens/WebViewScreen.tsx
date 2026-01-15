import { NativeStackScreenProps } from "@react-navigation/native-stack";
import * as Notifications from "expo-notifications";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import AppButton from "../components/AppButton";
import { RootStackParamList } from "../types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "WebView">;

export default function WebViewScreen({ navigation }: Props): React.ReactNode {
  const { bottom } = useSafeAreaInsets();
  const triggerNotification = async (
    title: string,
    body: string
  ): Promise<void> => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data: { screen: "VideoPlayer" },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 3,
        repeats: false,
        channelId: "default",
      },
    });
  };

  return (
    <View style={[styles.container, { paddingBottom: bottom }]}>
      <WebView
        source={{ uri: "https://expo.dev" }}
        style={styles.webview}
        onLoadEnd={() =>
          triggerNotification(
            "Website Loaded",
            "WebView finished loading successfully"
          )
        }
      />

      <View style={styles.footer}>
        <AppButton
          title="Trigger Notification 1"
          onPress={() =>
            triggerNotification("Hello 👋", "This is your first notification")
          }
        />

        <AppButton
          title="Trigger Notification 2"
          onPress={() =>
            triggerNotification(
              "Reminder ⏰",
              "This is your second notification"
            )
          }
        />

        <AppButton
          title="Go to Video Player"
          onPress={() => navigation.navigate("VideoPlayer")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  webview: { flex: 1 },
  footer: { paddingHorizontal: 16 },
});
