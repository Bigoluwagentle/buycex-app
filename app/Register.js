import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, StatusBar, Image } from "react-native";
import Logo from "../assets/icon.png";
import { Ionicons } from '@expo/vector-icons';
import CustomButton from "./CustomButton";
import { useRouter } from "expo-router";
import { Link } from "expo-router";

export default function RegisterScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email/phone and password.");
      return;
    }

    try {
      const userData = { email, token: "dummy_token_123" };

      router.replace("/LoginScreen");
    } catch (e) {
      Alert.alert("Login Error", "Could not save user session.");
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Image
        style={styles.logo}
        source={Logo}
        contentFit="contain"
      />
      <Text style={styles.title}>Sign Up Now!</Text>

      <Text style={{fontSize:18,marginLeft:5, marginBottom:5}}>Email/Phone</Text>
      <TextInput
        style={styles.input}
        placeholder="Email / Phone"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Text style={styles.btnopt}>Send OTP</Text>
      <Text style={{fontSize:18,marginLeft:5, marginBottom:5}}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Text style={{fontSize:18,marginLeft:5, marginBottom:5}}>OTP value</Text>
      <TextInput
        style={styles.input}
        placeholder="OTP VALUE"
        autoCapitalize="none"
      />

      <CustomButton title="Sign Up" onPress={handleLogin} style={{ width: "100%" }} />

      <TouchableOpacity
      >
        <Text style={styles.signupText}>
          Already have an account? <Link href="/Login" style={styles.signupLink}>Login</Link>
        </Text>
      </TouchableOpacity>

      <View style={styles.separatorContainer}>
        <View style={styles.separatorLine} />
        <Text style={styles.separatorText}>Or continue with</Text>
        <View style={styles.separatorLine} />
      </View>

      <View style={styles.socialButtonsContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <Ionicons name="logo-google" size={24} color="#333" />
          <Text style={styles.socialButtonText}>Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <Ionicons name="logo-apple" size={24} color="#333" />
          <Text style={styles.socialButtonText}>Apple</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 30,
    justifyContent: "center"
  },
  btnopt: {
    backgroundColor: "#222",
    color: "#FFF",
    padding: 8,
    textAlign: "center",
    marginBottom: 15,
    borderRadius:20
  },
  logo: {
    alignSelf: "center",
    marginBottom: 30,
    marginTop: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    height: 50,
    borderColor: "#E0E0E0",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    color: "#222"
  },
  signupText: {
    textAlign: "center",
    marginTop: 15,
    fontSize: 14,
    color: "#555",
  },
  signupLink: {
    color: "#2196F3",
    fontWeight: "bold",
  },
  separatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 30,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E0E0E0",
  },
  separatorText: {
    width: 150,
    textAlign: "center",
    color: "#777",
    fontSize: 14,
  },
  socialButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  socialButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingVertical: 12,
    marginHorizontal: 5,
  },
  socialButtonText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
});
