import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import AppHeader from "./src/components/AppHeader";
import AppList from "./src/components/AppList";
import InputAndSubmitButton from "./src/components/InputAndSubmitButton";
import { LinkDataObject } from "./src/types";
import { colors } from "./src/utils/colors";
const { PRIMARY } = colors;

// Quite a lot of passing around of variables here. I would switch to react-redux for a production app

export default function App() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [list, setList] = useState([] as LinkDataObject[]);
  const [error, setError] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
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
    paddingVertical: 40,
    paddingHorizontal: 15,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "flex-start",
  },
});
