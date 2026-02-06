import { StyleSheet, Text, View } from "react-native";
import { LinkDataObject } from "../../types";
import { colors } from "../../utils/colors";

const AppListCard: React.FC<{ linkData: LinkDataObject }> = ({ linkData }) => {
  const { alias, _links, self, short } = linkData;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{alias}</Text>
      <Text style={styles.content}>Links: {_links}</Text>
      <Text style={styles.content}>Original: {self}</Text>
      <Text style={styles.content}>Short: {short}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderRadius: 15,
    marginVertical: 5,
    padding: 5,
    paddingHorizontal: 10,
    backgroundColor: colors.SECONDARY,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.CONTRAST,
  },
  content: {
    paddingLeft: 10,
    fontSize: 15,
    color: colors.CONTRAST,
  },
});

export default AppListCard;
