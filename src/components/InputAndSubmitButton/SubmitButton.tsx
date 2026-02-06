import { StyleSheet, TouchableOpacity } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { colors } from "../../utils/colors";

const SubmitButton: React.FC<{ searchKeyword: string }> = ({
  searchKeyword,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => console.log(searchKeyword)}
    >
      <MaterialCommunityIcons
        name="send-variant-outline"
        size={32}
        color={colors.CONTRAST}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    width: 70,
    borderRadius: 30,
    backgroundColor: colors.SECONDARY,
    marginHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default SubmitButton;
