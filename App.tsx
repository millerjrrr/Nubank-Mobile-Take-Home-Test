import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "./src/utils/colors";
import InputAndSubmitButton from "./src/components/InputAndSubmitButton";
import AppHeader from "./src/components/AppHeader";
import { useState } from "react";
import AppList from "./src/components/AppList";
const { PRIMARY } = colors;

export default function App() {
  const [searchKeyword, setSearchKeyword] = useState("");

  const [list, setList] = useState([
    {
      alias: "https://link-king.com",
      _links: "https://www.link-king.com",
      self: "https://www.link-king.com",
      short: "link-king.com",
    },
  ]);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <AppHeader />
      <InputAndSubmitButton
        searchKeyword={searchKeyword}
        setSearchKeyword={setSearchKeyword}
        list={list}
        setList={setList}
      />
      <AppList list={list} />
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
