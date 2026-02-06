import { TextInput } from "react-native";
import { colors } from "../../utils/colors";

// Text input could easily be adapted to show errors and not submit for incorrect url formats but to make it easy to test
// I decided not to add this constraint. So any string can be accepted for now
// Chose not to clear test input on submit mainly for ease of testing for testers

const AppTextInput: React.FC<{
  searchKeyword: string;
  setSearchKeyword: (value: string) => void;
}> = ({ searchKeyword, setSearchKeyword }) => {
  const { CONTRAST, INACTIVE_CONTRAST, SECONDARY } = colors;

  return (
    <TextInput
      testID="url-input"
      placeholder={"Type an url here..."}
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
