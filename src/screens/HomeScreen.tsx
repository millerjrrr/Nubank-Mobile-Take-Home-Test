import { useState } from "react";
import { StyleSheet, View } from "react-native";
import AppHeader from "../components/AppHeader";
import AppList from "../components/AppList";
import InputAndSubmitButton from "../components/InputAndSubmitButton";
import { LinkDataObject } from "../types";
import { colors } from "../utils/colors";

const { PRIMARY } = colors;

export default function HomeScreen() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [list, setList] = useState<LinkDataObject[]>([]);
  const [error, setError] = useState(false);

  return (
    <View style={styles.container}>
      <AppHeader />
      <InputAndSubmitButton
        searchKeyword={searchKeyword}
        setSearchKeyword={setSearchKeyword}
        list={list}
        setList={setList}
        setError={setError}
      />
      <AppList list={list} error={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 50,
    paddingHorizontal: 20,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "flex-start",
  },
});
