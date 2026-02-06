import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useState } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { LinkDataObject } from "../../types";
import { colors } from "../../utils/colors";
import { shortenUrl } from "../../utils/shortenUrl";
import Loader from "./Loader";

// the submit function could be refactored into a utility
// would make more sense if the SubmitButton were used in multiple locations

const SubmitButton: React.FC<{
  searchKeyword: string;
  list: LinkDataObject[];
  setList: (value: LinkDataObject[]) => void;
  setError: (value: boolean) => void;
}> = ({ searchKeyword, list, setList, setError }) => {
  const [busy, setBusy] = useState(false);

  const filteredList = list.filter(
    (item) => item._links.self !== searchKeyword,
  );

  const submit = async () => {
    try {
      if (
        searchKeyword !== "" &&
        !list.map((item) => item._links.self).includes(searchKeyword)
      ) {
        setBusy(true);
        const { status, data } = await shortenUrl(searchKeyword);
        if (status >= 200 && status < 300) {
          setList([data, ...filteredList]);
        } else {
          setError(true);
        }
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <TouchableOpacity
      testID="submit-button"
      style={styles.container}
      onPress={submit}
      accessibilityRole="button"
      accessibilityLabel="Shorten URL"
      disabled={busy}
    >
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
