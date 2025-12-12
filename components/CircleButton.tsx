
import { StyleSheet, Pressable, View, Text } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

type CircleButtonProps = { 
    onPress?: () => void;
};

export default function CircleButton({ onPress }: CircleButtonProps) {
    
    return (
        <View style={styles.buttonContainer}>
        <Pressable 
            style={styles.circleButton}
            onPress={onPress}
        >
            <MaterialIcons name="add" size={38} color="#25292e" />
            <Text style={{ color: 'red' }}>TEST</Text>
        </Pressable>
        </View>
    );
}       

const styles = StyleSheet.create({
    circleButton: {
        width: 84,
        height: 84,
        borderRadius: 42,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 4,
        borderColor: "#ffd33d",
    },
    buttonContainer: {
        alignItems: "center",
        width: 84,
        height: 84,
        borderWidth: 4,
         borderColor: "#25292b",
        borderRadius: 42,
        padding: 3,

   },
});