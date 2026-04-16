import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Homescreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Zussette Mae E. Buena | IT2B</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000000",
  },
  text: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
  },
});
