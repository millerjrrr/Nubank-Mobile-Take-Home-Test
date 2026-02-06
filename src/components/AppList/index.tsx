import { FlatList, StyleSheet, Text } from "react-native";
import AppListCard from "./AppListCard";
import { LinkDataObject } from "../../types";
import { colors } from "../../utils/colors";

// using FlatList to display past searches, when list array has length 0 nothing will show
// could implement a message saying search results beforehand but not requested so left blank

const AppList: React.FC<{ list: LinkDataObject[]; error: boolean }> = ({
  list,
  error,
}) => {
  return error ? (
    <Text style={{ fontSize: 20, color: colors.CONTRAST, margin: 20 }}>
      Error: Could not connect to server
    </Text>
  ) : (
    <FlatList
      data={[...list]}
      renderItem={({ item, index }) => {
        return <AppListCard linkData={item} faded={index !== 0} />;
      }}
      keyExtractor={(item, index) => item.alias?.toString() ?? `item-${index}`}
      style={styles.flatList}
      onEndReachedThreshold={0.1}
    />
  );
};

const styles = StyleSheet.create({
  flatList: {
    marginVertical: 15,
    flex: 1,
    width: "100%",
  },
});

export default AppList;
