import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "./src/utils/colors";
import InputAndSubmitButton from "./src/components/InputAndSubmitButton";
import AppHeader from "./src/components/AppHeader";
import { useState } from "react";
const { PRIMARY } = colors;

export default function App() {
  const [searchKeyword, setSearchKeyword] = useState("");

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <AppHeader />
      <InputAndSubmitButton
        searchKeyword={searchKeyword}
        setSearchKeyword={setSearchKeyword}
      />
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
