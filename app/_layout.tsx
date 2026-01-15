import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { Platform } from "react-native";
import RootNavigator from "./src/navigation/RootNavigator";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export default function App(): React.ReactNode {
  useEffect(() => {
    Notifications.requestPermissionsAsync();

    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    }
  }, []);

  return <RootNavigator />;
}
