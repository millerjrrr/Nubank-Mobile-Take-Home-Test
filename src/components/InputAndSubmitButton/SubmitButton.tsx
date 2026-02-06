import { StyleSheet, TouchableOpacity } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { colors } from "../../utils/colors";
import { LinkDataObject } from "../../types";
import axios, { AxiosInstance } from "axios";
import { shortenUrl } from "../../utils/shortenUrl";
import { useState } from "react";
import Loader from "./Loader";

const SubmitButton: React.FC<{
  searchKeyword: string;
  list: LinkDataObject[];
  setList: (value: LinkDataObject[]) => void;
}> = ({ searchKeyword, list, setList }) => {
  const [busy, setBusy] = useState(true);

  const submit = async () => {
    setBusy(true);
    shortenUrl(searchKeyword);
  };

  return (
    <TouchableOpacity style={styles.container} onPress={submit}>
      {busy ? (
        <Loader />
      ) : (
        <MaterialCommunityIcons
          name="send-variant-outline"
          size={32}
          color={colors.CONTRAST}
        />
      )}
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
