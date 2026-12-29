import { StyleSheet, TextInput, Text, View, Button } from "react-native";

export default function App() {
  return (
    <View style={styles.AppContainer}>
      <View style={styles.InputContainer}>
        <TextInput style={styles.TextInput} placeholder="Enter text here..." />
        <Button title="Add Goal" />
      </View>
      <View>
        <Text>List of Goals</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  AppContainer: {
    flex: 1,
    backgroundColor: "#c769ec",
    alignItems: "center",
    justifyContent: "center",
  },
  InputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  TextInput: {
    borderColor: "#ccc",
    borderWidth: 1,
    width: "80%",
    marginRight: 8,
    padding: 8,
  },
});
