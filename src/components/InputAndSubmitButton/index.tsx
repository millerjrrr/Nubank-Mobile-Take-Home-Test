import { StyleSheet, View } from "react-native";
import AppTextInput from "./AppTextInput";
import SubmitButton from "./SubmitButton";

const InputAndSubmitButton: React.FC<{
  searchKeyword: string;
  setSearchKeyword: (value: string) => void;
}> = ({ searchKeyword, setSearchKeyword }) => {
  return (
    <View style={styles.container}>
      <AppTextInput
        searchKeyword={searchKeyword}
        setSearchKeyword={setSearchKeyword}
      />
      <SubmitButton searchKeyword={searchKeyword} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
});

export default InputAndSubmitButton;
