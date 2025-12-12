import {Modal, StyleSheet, Pressable, Text, View} from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

type EmojiPickerProps = {
    isVisible: boolean;
    children: React.ReactNode;
    onClose: () => void;
};

export default function EmojiPicker({ isVisible, children, onClose }: EmojiPickerProps) {
    return (
        <Modal
            visible={isVisible}
            animationType="slide" 
            transparent={true}
        >
            <View style={styles.modalContent}>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Choose a sticker </Text>
                    <Pressable onPress={onClose}>
                        <MaterialIcons name="close" size={28} color="#ebedf0ff" />
                    </Pressable>
                </View>
                <View>
                    {children}
                </View>
            </View>
        </Modal>
    );
}           


const styles = StyleSheet.create({
    modalContent: {
        position: "absolute",
        bottom: 0,
        width: "100%",
        height: "20%",
        backgroundColor: "#c4c423ff",
        borderTopLeftRadius: 20,    
        borderTopRightRadius: 20,
        padding: 16,
        maxHeight: "50%",
    },
    titleContainer: {
        flexDirection: "row",
        justifyContent: "space-between",        
        alignItems: "center",
        marginBottom: 12,
        backgroundColor: "#463707ff",
        padding: 8,
        
    },
    title: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
});