import { FlatList, StyleSheet } from "react-native";
import AppListCard from "./AppListCard";
import { LinkDataObject } from "../../types";

const AppList: React.FC<{ list: LinkDataObject[] }> = ({ list }) => {
  return (
    <FlatList
      data={[...list]}
      renderItem={({ item }) => {
        return <AppListCard linkData={item} />;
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
