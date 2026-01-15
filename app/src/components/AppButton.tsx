import { Pressable, StyleSheet, Text } from "react-native";

interface AppButtonProps {
  title: string;
  onPress: () => void;
}

export default function AppButton({
  title,
  onPress,
}: AppButtonProps): React.ReactNode {
  return (
    <Pressable onPress={onPress} style={styles.button}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    marginVertical: 6,
  },
  text: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },
});
