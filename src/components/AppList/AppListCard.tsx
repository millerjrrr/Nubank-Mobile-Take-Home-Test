import {
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from "react-native";
import { LinkDataObject } from "../../types";
import { colors } from "../../utils/colors";

// Card component for previously searched urls

const AppListCard: React.FC<{ linkData: LinkDataObject; faded: boolean }> = ({
  linkData,
  faded,
}) => {
  const {
    alias,
    _links: { self, short },
  } = linkData;

  return (
    <View style={[styles.container, { opacity: faded ? 0.6 : 1 }]}>
      <Text style={styles.title}>{short}</Text>
      <Text style={styles.content}>Original: {self}</Text>
      <Text style={styles.content}>Alias: {alias}</Text>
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
