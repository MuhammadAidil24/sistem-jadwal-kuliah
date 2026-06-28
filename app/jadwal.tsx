import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SectionList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { JadwalItem, jadwalPerHari } from "../data/data";

const HARI_COLOR: Record<string, [string, string]> = {
  Senin:  ["#1E40AF", "#0EA5E9"],
  Selasa: ["#0369A1", "#06B6D4"],
  Rabu:   ["#0E7490", "#22D3EE"],
  Kamis:  ["#1D4ED8", "#38BDF8"],
  Jumat:  ["#1E3A8A", "#0284C7"],
};

function SectionHeader({ hari }: { hari: string }) {
  const colors = HARI_COLOR[hari] ?? ["#1E40AF", "#0EA5E9"];
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.sectionHeader}
    >
      <MaterialCommunityIcons name="calendar-today" size={18} color="#FFFFFF" />
      <Text style={styles.sectionHeaderText}>{hari}</Text>
    </LinearGradient>
  );
}

function JadwalCard({ item }: { item: JadwalItem }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <LinearGradient
          colors={["#1E40AF", "#0EA5E9"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconBox}
        >
          <MaterialCommunityIcons name="book-open-variant" size={18} color="#FFFFFF" />
        </LinearGradient>
        <Text style={styles.cardNama}>{item.mataKuliah}</Text>
      </View>

      <View style={styles.infoRow}>
        <MaterialCommunityIcons name="door" size={16} color="#0EA5E9" />
        <Text style={styles.infoText}>
          Ruangan: <Text style={styles.infoValue}>{item.ruangan}</Text>
        </Text>
      </View>

      <View style={styles.infoRow}>
        <MaterialCommunityIcons name="clock-outline" size={16} color="#0EA5E9" />
        <Text style={styles.infoText}>
          Jam: <Text style={styles.infoValue}>{item.jamMulai} – {item.jamSelesai}</Text>
        </Text>
      </View>
    </View>
  );
}

export default function JadwalScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <SectionList
        sections={jadwalPerHari}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <JadwalCard item={item} />}
        renderSectionHeader={({ section }) => (
          <SectionHeader hari={section.hari} />
        )}
        ListHeaderComponent={
          <LinearGradient
            colors={["#1E40AF", "#0EA5E9"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.banner}
          >
            <MaterialCommunityIcons name="calendar-week" size={36} color="#FFFFFF" />
            <Text style={styles.bannerTitle}>Jadwal Kuliah</Text>
            <Text style={styles.bannerSubtitle}>Semester Ganjil 2025/2026</Text>
          </LinearGradient>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={true}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F9FF",
  },
  listContent: {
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
  },
  bannerSubtitle: {
    color: "#BAE6FD",
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 8,
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#FFFFFF",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 8,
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