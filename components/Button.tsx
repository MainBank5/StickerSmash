import { FontAwesome } from "@expo/vector-icons";
import { StyleSheet, Pressable, View, Text } from "react-native";

type ButtonProps = {
  label: string;
  theme?: "primary";
};


export default function Button({ label, theme }: ButtonProps) {
    if (theme === "primary") {


  return (
    <View style={styles.buttonContainer}>
        <Pressable 
        style={styles.button}
        onPress={() => alert("You pressed a button")}
        >
            <Text style={styles.buttonLabel}>{label}</Text>
        </Pressable>
    </View>
   ) } else {
    return (
    <View style={[styles.buttonContainer, {borderWidth: 1, borderColor: "#ffd33d",   borderRadius: 10,}]} >
        <Pressable 
        style={[styles.button, {backgroundColor: "#ffd33d", flexDirection: "row"}]}
        onPress={() => alert("You pressed a button")}
        >
            <FontAwesome name="picture-o" size={24} color="#25292e" style={styles.buttonIcon} />
            <Text style={styles.buttonLabel}>{label}</Text>

        </Pressable>
        
    </View>
    );
   }
    
}

const styles = StyleSheet.create({

  button: {
    backgroundColor: "#1E90FF",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    width:320, 
    flexDirection: "row",
  },
  buttonContainer: {
    alignItems: "center",
    width: 320,
    marginTop: 30,
    marginHorizontal: 20,
    padding: 3
  },
  buttonLabel: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  buttonIcon: {
    paddingRight: 8,
    marginRight: 8,
  },
}); 