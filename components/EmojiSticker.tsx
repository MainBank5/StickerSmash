import { View } from "react-native";
import { Image } from "expo-image";

type EmojiStickerProps = {
    stickerSource: string;
    imageSize?: number;
};

export default function EmojiSticker({ stickerSource, imageSize = 40 }: EmojiStickerProps) {
    return (
        <View style={{ top:-350}}>
            <Image
                source={stickerSource}
                style={{ width: imageSize, height: imageSize }}
            />
        </View>
    );
}