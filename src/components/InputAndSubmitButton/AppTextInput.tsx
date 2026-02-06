import { TextInput } from "react-native";
import { colors } from "../../utils/colors";

const AppTextInput: React.FC<{
  searchKeyword: string;
  setSearchKeyword: (value: string) => void;
}> = ({ searchKeyword, setSearchKeyword }) => {
  const { CONTRAST, INACTIVE_CONTRAST, SECONDARY } = colors;

  return (
    <TextInput
      placeholder={"Type an url here to "}
      placeholderTextColor={INACTIVE_CONTRAST}
      autoComplete="off"
      selectionColor={CONTRAST}
      autoCorrect={false}
      allowFontScaling={false}
      underlineColorAndroid="transparent"
      keyboardAppearance="light"
      autoCapitalize="none"
      value={searchKeyword}
      onChangeText={(value: string) => setSearchKeyword(value)}
      style={{
        flex: 1,
        zIndex: 10,
        height: 50,
        borderRadius: 30,
        backgroundColor: SECONDARY,
        paddingHorizontal: 20,
        fontSize: 20,
        color: CONTRAST,
      }}
    />
  );
};

export default AppTextInput;
