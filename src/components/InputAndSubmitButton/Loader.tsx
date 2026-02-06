import React, { useEffect } from "react";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { colors } from "../../utils/colors";

// a simple loader. Always good to have when accessing apis

interface LoaderProps {
  size?: number;
  color?: string;
  duration?: number;
}
const Loader: React.FC<LoaderProps> = ({
  size = 32,
  color,
  duration = 1000,
}) => {
  const { CONTRAST } = colors;
  const loaderColor = color || CONTRAST;

  const initialRotation = useSharedValue(0);

  const transform = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${initialRotation.value}deg` }],
    };
  });

  useEffect(() => {
    const animation = withRepeat(
      withTiming(360, {
        duration,
        easing: Easing.linear,
      }),
      -1,
    );

    initialRotation.value = animation;

    return () => {
      initialRotation.value = 0;
    };
  }, []);

  return (
    <Animated.View style={transform}>
      <EvilIcons name="spinner-3" size={size} color={loaderColor} />
    </Animated.View>
  );
};

export default Loader;
