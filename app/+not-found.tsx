import { Link, Stack } from "expo-router";
import {View, Text, StyleSheet} from "react-native";

export default function NotFound() {
  return (
    <>
    <Stack.Screen
      options={{ title: "Oops! Page Not Found" }}
    />
    <View style={styles.container}>
      <Text style={styles.text}>404 - Page Not Found</Text>
      <Link href="/" style={styles.button}>  
        Go back to Home
      </Link>
    </View>

    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#25292b",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#ffffff",
    fontSize: 20,
  },
    button: {   
    marginTop: 20,
    color: "#1E90FF",
    textDecorationLine: "underline",
    fontSize: 18,
  },
});