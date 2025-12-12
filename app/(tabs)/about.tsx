import { Text, View, StyleSheet } from "react-native";

export default function Index() {
    return ( 
        <View
            style={styles.container}
        >
            <Text style={styles.text}>This is now showing my about page </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container : {
        backgroundColor: "#25292b", 
        flex: 1,
        justifyContent: "center",
        alignItems: "center",

    },
    text: {
        color: "#ffffff",
        fontSize: 20,
    },
});