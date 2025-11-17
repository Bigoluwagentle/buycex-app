import React, { useState, useRef, useCallback, useMemo } from "react";
import { View, Text, StyleSheet, FlatList, Dimensions, StatusBar, Image} from "react-native";
import { useRouter } from "expo-router";
import CustomButton from "./CustomButton";
import Logo from "../assets/herosection-img.png"

const { width } = Dimensions.get("window");

const slides = [
  {
    key: "s1",
    title: "Trade Crypto Anywhere, Capture Every Opportunity.",
  },
  {
    key: "s2",
    title: "Buy Crypto with ease.",
  },
  {
    key: "s3",
    title: "Sell Crypto and increase your assets without any problem.",
  },
];

const Slide = ({ item }) => (
  <View style={styles.slide}>
    <Image style={styles.image} source={Logo} contentFit="contain" />
    <Text style={styles.slideTitle}>{item.title}</Text>
  </View>
);

const OnboardingScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  const router = useRouter();

  const viewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index || 0);
    }
  }, []);

  const viewConfig = useMemo(() => ({ viewAreaCoveragePercentThreshold: 50 }), []);

  const scrollToNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1, animated: true });
    } else {
      router.replace("/Login");
    }
  };

  const Dots = () => (
    <View style={styles.dotsContainer}>
      {slides.map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            { backgroundColor: index === currentIndex ? "#222" : "#BDBDBD" },
          ]}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={({ item }) => <Slide item={item} />}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={viewConfig}
        keyExtractor={(item) => item.key}
      />

      <Dots />

      <View style={styles.buttonContainer}>
        <CustomButton
          title={currentIndex === slides.length - 1 ? "Get Started" : "Next"}
          onPress={scrollToNext}
          style={{ width: "90%" }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  slide: {
    width,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  image: {
    marginBottom: 40,
    width: 360,
    height:300
  },
  slideTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "#333",
    paddingHorizontal: 20,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 20,
  },
  dot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    marginHorizontal: 8,
  },
  buttonContainer: {
    alignItems: "center",
    paddingBottom: 40,
  },
});

export default OnboardingScreen;
