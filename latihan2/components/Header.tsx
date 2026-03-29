import { View, Text, StyleSheet } from "react-native";
import { useNavbarStore } from "@/store/useNavbarStore";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Header() {
  const showHeader = useNavbarStore((s) => s.showHeader);

  return (
    <SafeAreaView
    className="px-16"
      style={[
        styles.container,
        {
          top: showHeader ? 0 : -100,
        },
      ]}
    >
      <Text style={styles.text}>Welcome Squad</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    height: 80,
    left: 0,
    right: 0,
    backgroundColor: "#111",
    justifyContent: "center",
    paddingHorizontal: 20,
    zIndex: 50,
  },
  text: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
});