import { StyleSheet, View } from "react-native";
import AppTextInput from "./AppTextInput";
import SubmitButton from "./SubmitButton";
import { LinkDataObject } from "../../types";

// input and submit button joined into compact subcomponent as their share some logic

const InputAndSubmitButton: React.FC<{
  searchKeyword: string;
  setSearchKeyword: (value: string) => void;
  list: LinkDataObject[];
  setList: (value: LinkDataObject[]) => void;
  setError: (value: boolean) => void;
}> = ({ searchKeyword, setSearchKeyword, list, setList, setError }) => {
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
        setError={setError}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginVertical: 10,
  },
});

export default InputAndSubmitButton;
