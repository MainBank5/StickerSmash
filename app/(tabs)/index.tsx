import { Link } from "expo-router";
import { Text, View, StyleSheet } from "react-native";
import ImageViewer from "@/components/ImageViewer";
import Button from "@/components/Button";


const PlaceholderImage = require("../../assets/images/background-image.png");


export default function Index() {
  return (
    <View
      style={styles.container}

    >
      <View style={styles.ImageContainer}>
        <ImageViewer imgSource={PlaceholderImage} />
      </View>
      
      <View style={styles.footerContainer}>
        <Button label="Take a photo" theme="primary"/>
        <Button label="Choose a photo" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container : {
    backgroundColor: "#25292b",
    flex: 1,
    alignItems: "center",
    
  },
  button: {
    marginTop: 20,
    color: "#1E90FF",
    textDecorationLine: "underline",
    fontSize: 18,
  },
  ImageContainer: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  footerContainer: {
    flex: 1/3,
    alignItems: "center",
    justifyContent: "center",
  }
});