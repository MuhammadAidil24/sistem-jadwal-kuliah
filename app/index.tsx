import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { mataKuliahList } from "../data/data";

export default function RingkasanScreen() {
  const totalSks = mataKuliahList.reduce((total, mk) => total + mk.sks, 0);

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Banner dengan gradasi */}
        <LinearGradient
          colors={["#1E40AF", "#0EA5E9"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <MaterialCommunityIcons name="school" size={36} color="#FFFFFF" />
          <Text style={styles.bannerTitle}>Semester Ganjil 2025/2026</Text>
          <Text style={styles.bannerSubtitle}>
            {mataKuliahList.length} Mata Kuliah {"•"} {totalSks} SKS Total
          </Text>
        </LinearGradient>

        <Text style={styles.sectionLabel}>Daftar Mata Kuliah</Text>

        {mataKuliahList.map((mk) => (
          <View key={mk.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <LinearGradient
                colors={["#1E40AF", "#0EA5E9"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.iconBox}
              >
                <MaterialCommunityIcons name="book-education" size={18} color="#FFFFFF" />
              </LinearGradient>
              <Text style={styles.cardNama} numberOfLines={2}>{mk.nama}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{mk.sks} SKS</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <MaterialCommunityIcons name="barcode" size={16} color="#0EA5E9" />
              <Text style={styles.infoText}>
                Kode: <Text style={styles.infoValue}>{mk.kode}</Text>
              </Text>
            </View>

            <View style={styles.infoRow}>
              <MaterialCommunityIcons name="account-tie" size={16} color="#0EA5E9" />
              <Text style={styles.infoText}>
                Dosen: <Text style={styles.infoValue}>{mk.dosen}</Text>
              </Text>
            </View>
          </View>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F9FF",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  banner: {
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
    gap: 8,
  },
  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 8,
    textAlign: "center",
  },
  bannerSubtitle: {
    color: "#BAE6FD",
    fontSize: 14,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1E40AF",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#0EA5E9",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    gap: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#0EA5E9",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  cardNama: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: "#1E293B",
  },
  badge: {
    backgroundColor: "#DBEAFE",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: "#1E40AF",
    fontWeight: "700",
    fontSize: 13,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  infoText: {
    fontSize: 13,
    color: "#64748B",
  },
  infoValue: {
    color: "#1E293B",
    fontWeight: "600",
  },
});