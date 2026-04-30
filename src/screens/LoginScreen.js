import React from "react";
import { View, TextInput, TouchableOpacity, Text } from "react-native";
import { COLORS } from "../styles/theme";

export default function Login({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <TextInput placeholder="Email" style={{ backgroundColor: "#eee", padding: 12, borderRadius: 10, marginBottom: 10 }} />
      <TextInput placeholder="Senha" secureTextEntry style={{ backgroundColor: "#eee", padding: 12, borderRadius: 10 }} />

      <TouchableOpacity
        style={{ backgroundColor: COLORS.primary, padding: 15, borderRadius: 10, marginTop: 10 }}
        onPress={() => navigation.replace("Main")}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>Acessar</Text>
      </TouchableOpacity>
    </View>
  );
}