import { StatusBar } from "expo-status-bar";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  interpolateColor,
} from "react-native-reanimated";

export default function App() {
  const width = useSharedValue(150);
  const opacity = useSharedValue(0.5);
  const progress = useSharedValue(0); // 0 → tomato, 1 → green

  const animatedStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      ["tomato", "green"]
    );

    return {
      width: width.value,
      opacity: opacity.value,
      backgroundColor,
    };
  });

  const handlePress = () => {
    width.value = withTiming(width.value === 150 ? 300 : 150, {
      duration: 800,
    });

    opacity.value = withTiming(opacity.value === 1 ? 0.5 : 1, {
      duration: 800,
    });

    progress.value = withTiming(progress.value === 0 ? 1 : 0, {
      duration: 800,
    });
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.box, animatedStyle]} />
      <Pressable onPress={handlePress} style={styles.button}>
        <Text style={styles.buttonText}>Değiştir</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  box: {
    width: 150,
    height: 150,
    backgroundColor: "tomato",
    borderRadius: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "green",
    width: 150,
    height: 30,
    borderRadius: 12,
    justifyContent: "center",
  },
  buttonText: {
    textAlign: "center",
    color: "#fff",
  },
});
