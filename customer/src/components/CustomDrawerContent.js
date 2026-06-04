// src/components/CustomDrawerContent.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const CustomDrawerContent = ({ navigation }) => {
  const menuItems = [
    { name: "Home", icon: "home-outline", screen: "MainTabs" },
    { name: "My Rides", icon: "car-outline", screen: "RideHistory" },
    { name: "Payment", icon: "card-outline", screen: "Payment" },
    { name: "Wallet", icon: "wallet-outline", screen: "Payment" },
    { name: "Support", icon: "headset-outline", screen: "Support" },
    { name: "Settings", icon: "settings-outline", screen: "Setting" },
    {
      name: "Invite Friends",
      icon: "share-social-outline",
      screen: "MainTabs",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>RS</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Ionicons name="pencil" size={14} color="#ebf1ed" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>Rahul Sharma</Text>
          <Text style={styles.userEmail}>rahul.sharma@email.com</Text>
          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>45</Text>
              <Text style={styles.statLabel}>Rides</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statNumber}>4.8</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statNumber}>₹420</Text>
              <Text style={styles.statLabel}>Wallet</Text>
            </View>
          </View>
        </View>

        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => {
                navigation.closeDrawer();
                navigation.navigate(item.screen);
              }}
            >
              <Ionicons name={item.icon} size={22} color="#50605a" />
              <Text style={styles.menuText}>{item.name}</Text>
              <Ionicons
                name="chevron-forward"
                size={16}
                color="#b9cabe"
                style={styles.menuArrow}
              />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.promoCard}>
          <MaterialCommunityIcons name="gift" size={32} color="#2d2e2b" />
          <View style={styles.promoTextContainer}>
            <Text style={styles.promoTitle}>Refer & Earn</Text>
            <Text style={styles.promoDesc}>Get ₹100 for each friend</Text>
          </View>
          <TouchableOpacity style={styles.referButton}>
            <Text style={styles.referButtonText}>Refer</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={22} color="#81938a" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ebf1ed",
  },
  profileSection: {
    alignItems: "center",
    paddingVertical: 32,
    backgroundColor: "#fff",
    marginBottom: 8,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#50605a",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 32,
    fontWeight: "600",
    color: "#ebf1ed",
  },
  editButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#2d2e2b",
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  userName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2d2e2b",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 13,
    color: "#81938a",
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  stat: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2d2e2b",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#81938a",
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#b9cabe",
  },
  menuSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#b9cabe",
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    color: "#2d2e2b",
    marginLeft: 14,
  },
  menuArrow: {
    opacity: 0.5,
  },
  promoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
  },
  promoTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  promoTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2d2e2b",
  },
  promoDesc: {
    fontSize: 12,
    color: "#81938a",
    marginTop: 2,
  },
  referButton: {
    backgroundColor: "#2d2e2b",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  referButtonText: {
    color: "#ebf1ed",
    fontSize: 12,
    fontWeight: "600",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 32,
    paddingVertical: 14,
  },
  logoutText: {
    fontSize: 15,
    color: "#81938a",
    marginLeft: 14,
  },
});

export default CustomDrawerContent;
