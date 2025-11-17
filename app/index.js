import { View, Text, StyleSheet, Image } from "react-native";
import Logo from "../assets/icon.png";
import React, { useEffect } from "react";
import { useRouter } from "expo-router";

const SplashScreen = () => {
    const router = useRouter();
    useEffect(() => {
        const timer = setTimeout(() => {
        router.replace("/Onboading");
        }, 3000);
        return () => clearTimeout(timer);
    }, [router]);
    return(
        <View style={styles.container}>
            <Image source={Logo} />
            <Text style={styles.title}>Where the Future of Crypto Begin</Text>
        </View>
    )
}
export default SplashScreen;

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: "#222",
        alignItems: "center",
        justifyContent: "center"
    },
    title: {
        color: "#FFF",
        marginTop: 40,
        fontSize:20,
        letterSpacing: 2,
        textAlign: "center"
    }
})