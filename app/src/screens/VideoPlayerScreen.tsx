import { VideoView, useVideoPlayer } from "expo-video";
import { StyleSheet, View } from "react-native";

export default function VideoPlayerScreen(): React.ReactNode {
  const player = useVideoPlayer(
    "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    (player) => {
      player.loop = false;
      player.play();
    }
  );

  return (
    <View style={styles.container}>
      <VideoView
        style={styles.video}
        player={player}
        allowsFullscreen
        allowsPictureInPicture
        nativeControls
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
  },
  video: {
    width: "100%",
    height: 260,
  },
});
