import {StyleSheet, FlatList, Platform, Pressable } from "react-native";
import { useState } from "react";
import { Image } from "expo-image";

type EmojiListProps = {
    onSelectEmoji: (image: string) => void;
    onCloseModal: () => void;
};

export default function EmojiList({ onSelectEmoji, onCloseModal }: EmojiListProps) {
    const [emojiList] = useState<string[]>([
        require("../assets/images/emoji1.png"), 
        require("../assets/images/emoji2.png"),
        require("../assets/images/emoji3.png"),
        require("../assets/images/emoji4.png"),
        require("../assets/images/emoji5.png"),
        require("../assets/images/emoji6.png"),
    ]);
    return (
        <FlatList
        horizontal
        showsHorizontalScrollIndicator = {Platform.OS === "web" ? true : false}
        data={emojiList}
        contentContainerStyle={styles.emojiListContainer}
        renderItem={({ item, index }) => (
            <Pressable
                onPress={() => {
                    onSelectEmoji(item);
                    onCloseModal();
                }}
                
            >
                 
                <Image
                    source={item}
                    key={index}
                    style={styles.emojiImage}
                />

            </Pressable>
                
            )}
        />
    )
};

const styles = StyleSheet.create({
    emojiListContainer: {
        paddingHorizontal: 8,
        alignItems: "center",
        borderTopRightRadius: 12,
        borderTopLeftRadius: 12,
        flexDirection: "row",
        justifyContent: "space-between",

    },
    emojiButton: {
        margin: 6,
        padding: 6,
        borderRadius: 8,
        backgroundColor: "#ebedf0ff",
    },
    emojiImage: {
        width: 70,
        height: 70,
        marginRight: 12,
    },


});