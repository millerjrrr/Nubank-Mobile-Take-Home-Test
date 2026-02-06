import { Text } from "react-native";
import { colors } from "../utils/colors";

const AppHeader = () => {
  return (
    <>
      <Text
        style={{
          color: colors.CONTRAST,
          padding: 5,
          fontWeight: "bold",
          fontSize: 22,
          textAlign: "center",
        }}
      >
        Nubank Mobile Take-Home Test
      </Text>
      <Text
        style={{
          color: colors.CONTRAST,
          padding: 5,
          fontSize: 20,
        }}
      >
        Send an url to be shortened
      </Text>
    </>
  );
};

export default AppHeader;
