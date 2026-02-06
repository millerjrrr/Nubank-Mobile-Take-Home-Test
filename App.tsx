import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "./src/utils/colors";
import InputAndSubmitButton from "./src/components/InputAndSubmitButton";
import AppHeader from "./src/components/AppHeader";
import { useState } from "react";
import AppList from "./src/components/AppList";
import { LinkDataObject } from "./src/types";
const { PRIMARY } = colors;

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
      {error ? (
        <Text style={{ fontSize: 20, color: colors.CONTRAST, margin: 20 }}>
          Error: Could not connect to server
        </Text>
      ) : (
        <AppList list={list} />
      )}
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
