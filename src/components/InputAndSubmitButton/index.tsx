import { StyleSheet, View } from "react-native";
import AppTextInput from "./AppTextInput";
import SubmitButton from "./SubmitButton";
import { LinkDataObject } from "../../types";

const InputAndSubmitButton: React.FC<{
  searchKeyword: string;
  setSearchKeyword: (value: string) => void;
  list: LinkDataObject[];
  setList: (value: LinkDataObject[]) => void;
}> = ({ searchKeyword, setSearchKeyword, list, setList }) => {
  return (
    <View style={styles.container}>
      <AppTextInput
        searchKeyword={searchKeyword}
        setSearchKeyword={setSearchKeyword}
      />
      <SubmitButton
        searchKeyword={searchKeyword}
        list={list}
        setList={setList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
});

export default InputAndSubmitButton;
