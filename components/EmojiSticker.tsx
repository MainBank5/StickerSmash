import { View } from "react-native";
import { Image } from "expo-image";
import Animated, {
    useAnimatedStyle,
    withSpring,
    useSharedValue
}  from "react-native-reanimated";
import { ImageSourcePropType } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

type Props = {
    stickerSource: string;
    imageSize?: number;
};

export default function EmojiSticker({ stickerSource, imageSize = 40 }: Props) {
    const scaleImage = useSharedValue(imageSize);

    const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onStart(() => {
        if (scaleImage.value !== imageSize * 2) {
            scaleImage.value = scaleImage.value * 2;
        } else {
            scaleImage.value = Math.round(scaleImage.value / 2);
        }
    });

    const imageStyle = useAnimatedStyle(() => {
        return {
            width: withSpring(scaleImage.value, { damping: 10, stiffness: 200 }),
            height: withSpring(scaleImage.value, { damping: 10, stiffness: 200 }),
        };
    });

    return (
        <View style={{ top:-350}}>
            <GestureDetector gesture={doubleTap}>
            <Animated.Image
                source={stickerSource as ImageSourcePropType}
                resizeMode={"contain"}
                style={[imageStyle, { width: imageSize, height: imageSize }]}
            />
            </GestureDetector>
        </View>
    );
}