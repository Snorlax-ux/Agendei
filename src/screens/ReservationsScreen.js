import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { COLORS, SIZES, SHADOW } from "../styles/theme";

export default function Reservations() {
  return (
    <View style={{ flex: 1, padding: SIZES.padding, backgroundColor: COLORS.white }}>
      
      <View style={{
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 20,
        marginBottom: 15,
        ...SHADOW
      }}>
        <Text style={{ fontWeight: "600" }}>Consulta Dr. João</Text>
        <Text style={{ color: COLORS.dark }}>10/02/2024 - 09:00</Text>

        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10 }}>
          
          <TouchableOpacity style={{
            backgroundColor: COLORS.primary,
            padding: 8,
            borderRadius: 10
          }}>
            <Text style={{ color: "#fff" }}>Reagendar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={{
            backgroundColor: "#ff6b6b",
            padding: 8,
            borderRadius: 10
          }}>
            <Text style={{ color: "#fff" }}>Cancelar</Text>
          </TouchableOpacity>

        </View>
      </View>

    </View>
  );
}