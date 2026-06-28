import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Pertemuan, pertemuanList } from "../data/data";

function PertemuanItem({ item }: { item: Pertemuan }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <LinearGradient
          colors={["#1E40AF", "#0EA5E9"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconBox}
        >
          <MaterialCommunityIcons name="book-open-page-variant" size={18} color="#FFFFFF" />
        </LinearGradient>
        <Text style={styles.cardNama} numberOfLines={1}>{item.mataKuliahNama}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>#{item.pertemuanKe}</Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <MaterialCommunityIcons name="text" size={16} color="#0EA5E9" />
        <Text style={styles.infoValue} numberOfLines={2}>{item.topik}</Text>
      </View>

      <View style={styles.infoRow}>
        <MaterialCommunityIcons name="calendar-month" size={16} color="#0EA5E9" />
        <Text style={styles.infoText}>{item.tanggal}</Text>
      </View>
    </View>
  );
}

function ListHeader() {
  return (
    <LinearGradient
      colors={["#1E40AF", "#0EA5E9"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.banner}
    >
      <MaterialCommunityIcons name="format-list-numbered" size={36} color="#FFFFFF" />
      <Text style={styles.bannerTitle}>Daftar Pertemuan</Text>
      <Text style={styles.bannerSubtitle}>
        Total {pertemuanList.length} pertemuan terdaftar
      </Text>
    </LinearGradient>
  );
}

function ListEmpty() {
  return (
    <View style={styles.emptyContainer}>
      <MaterialCommunityIcons name="clipboard-off-outline" size={64} color="#BAE6FD" />
      <Text style={styles.emptyTitle}>Belum Ada Pertemuan</Text>
      <Text style={styles.emptySubtitle}>Data pertemuan akan muncul di sini</Text>
    </View>
  );
}

function ItemSeparator() {
  return <View style={styles.separator} />;
}

export default function PertemuanScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <FlatList
        data={pertemuanList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PertemuanItem item={item} />}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={<ListHeader />}
        ListEmptyComponent={<ListEmpty />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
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
    flex: 1,
    fontSize: 13,
    color: "#1E293B",
    fontWeight: "600",
  },
  separator: {
    height: 12,
  },
  emptyContainer: {
    alignItems: "center",
    paddingTop: 80,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#64748B",
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#94A3B8",
  },
});