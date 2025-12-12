import { Link } from "expo-router";
import { Text, View, StyleSheet } from "react-native";
import ImageViewer from "@/components/ImageViewer";
import Button from "@/components/Button";
import * as ImagePicker from "expo-image-picker"
import { useState } from "react";
import CircleButton from "@/components/CircleButton";
import IconButton from "@/components/IconButton";
import EmojiPicker from "@/components/EmojiPicker";
import EmojiList from "@/components/EmojiList";
import EmojiSticker from "@/components/EmojiSticker";

const PlaceholderImage = require("../../assets/images/background-image.png");


export default function Index() {
  const [selectedImage, setSelectedImage] =  useState<string | null>(null);
  const [showAppOptions, setShowAppOptions] = useState<boolean>(false);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [pickedEmoji, setPickedEmoji] = useState<string | null>(null);


  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "images",
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      setShowAppOptions(true);
      console.log(result.assets[0].uri);
    }
    else{
      console.log("User cancelled image picker");
      alert("you did not select any image");
    }
  }

  const onReset = () => {
    setShowAppOptions(false);
  }

  const onAddSticker = () => {
    console.log("Add Sticker");
    setIsModalVisible(true);
  }

  const onSaveImage = async () => {
    console.log(" Image saved");
  }

  const onModalClose = () => {
    setIsModalVisible(false);
  }

  return (
    <View
      style={styles.container}

    >
      <View style={styles.ImageContainer}>
        <ImageViewer imgSource={selectedImage || PlaceholderImage} />
        {pickedEmoji && <EmojiSticker stickerSource={pickedEmoji} imageSize={40}/>}
      </View>
      {showAppOptions ? (
        <View style={styles.OptionsContainer}> 
          <View style={styles.optionsRow}>
            <IconButton icon="refresh" label="Reset" onPress={onReset} />
            <CircleButton onPress={onAddSticker} />
            <IconButton icon="save-alt" label="Save" onPress={onSaveImage} />
          </View>
        </View>
      ) :(
        <View style={styles.footerContainer}>
        <Button label="Use this  photo" theme="primary" onPress={() => setShowAppOptions(true)}  />
        <Button label="Choose a photo" onPress={pickImage} />
      </View>

      )}
      <EmojiPicker isVisible={isModalVisible} onClose={onModalClose} >
        <Text>Emoji Picker works!</Text>
        <EmojiList 
          onSelectEmoji={setPickedEmoji}
          onCloseModal={onModalClose}
        />
      </EmojiPicker>
      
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
    marginTop: 30,
    flex: 1,
  },
  footerContainer: {
    flex: 1/3,
    alignItems: "center",
    justifyContent: "center",
  }, 
  OptionsContainer: {
    position: "absolute",
    bottom: 80,
  }, 
  optionsRow: {
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  gap: 30,
}

});