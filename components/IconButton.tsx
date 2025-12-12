import { View, StyleSheet, Pressable, Text} from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

type IconButtonProps = {
    icon: keyof typeof MaterialIcons.glyphMap;
    onPress?: () => void;
    label: string;
};

export default function IconButton({ icon, onPress, label }: IconButtonProps) {
    
    return (
        <View style={styles.iconButton}>
            <Pressable 
                style={styles.iconContainer}
                onPress={onPress}
            >
                <MaterialIcons name={icon} size={24} color="#fff" />
            </Pressable>
            <Text style={styles.iconButtonLabel}>{label}</Text>
        </View>
    );  
}

const styles = StyleSheet.create({
    iconButton: {
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 42,
        padding: 3,
        flex: 1,
    }, 
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#ffd33d",
        alignItems: "center",
        justifyContent: "center",
    },
    iconButtonLabel: {
        marginTop: 8,
        color: "#fff",
        fontSize: 12,
    },
});