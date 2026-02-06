import { Text } from "react-native";
import { colors } from "../utils/colors";

const AppHeader = () => {
  return (
    <>
      <Text
        style={{
          color: colors.CONTRAST,
          padding: 10,
          fontWeight: "bold",
          fontSize: 25,
        }}
      >
        Nubank Mobile Take Home Test
      </Text>
      <Text
        style={{
          color: colors.CONTRAST,
          padding: 10,
          fontSize: 20,
        }}
      >
        Send an url to be shortened
      </Text>
    </>
  );
};

export default AppHeader;
