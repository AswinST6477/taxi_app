// src/screens/UserScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const UserScreen = ({ navigation }) => {
  const userInfo = [
    { icon: "person", label: "Full Name", value: "Rahul Sharma", edit: true },
    {
      icon: "call",
      label: "Phone Number",
      value: "+91 98765 43210",
      edit: true,
    },
    {
      icon: "mail",
      label: "Email",
      value: "rahul.sharma@email.com",
      edit: true,
    },
    {
      icon: "location",
      label: "Default Address",
      value: "42B, Palm Grove Colony",
      edit: true,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.openDrawer()}
          style={styles.menuButton}
        >
          <Ionicons name="menu" size={24} color="#2d2e2b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.editProfileButton}>
          <Text style={styles.editProfileText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarLargeText}>RS</Text>
          </View>
          <Text style={styles.userNameLarge}>Rahul Sharma</Text>
          <Text style={styles.userStatus}>Verified Member</Text>
          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons key={star} name="star" size={18} color="#FFD700" />
            ))}
            <Text style={styles.ratingValue}>(4.8)</Text>
          </View>
        </View>

        <View style={styles.infoSection}>
          {userInfo.map((info, index) => (
            <View key={index} style={styles.infoCard}>
              <View style={styles.infoIcon}>
                <Ionicons name={info.icon} size={20} color="#50605a" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>{info.label}</Text>
                <Text style={styles.infoValue}>{info.value}</Text>
              </View>
              {info.edit && (
                <Ionicons name="chevron-forward" size={18} color="#b9cabe" />
              )}
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.logoutButtonLarge}>
          <Ionicons name="log-out-outline" size={22} color="#81938a" />
          <Text style={styles.logoutTextLarge}>Logout</Text>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#b9cabe",
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ebf1ed",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2d2e2b",
  },
  editProfileButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#ebf1ed",
    borderRadius: 8,
  },
  editProfileText: {
    color: "#50605a",
    fontSize: 14,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#50605a",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarLargeText: {
    fontSize: 40,
    fontWeight: "700",
    color: "#ebf1ed",
  },
  userNameLarge: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2d2e2b",
    marginBottom: 4,
  },
  userStatus: {
    fontSize: 13,
    color: "#81938a",
    marginBottom: 12,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingValue: {
    fontSize: 14,
    color: "#81938a",
    marginLeft: 4,
  },
  infoSection: {
    gap: 12,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ebf1ed",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: "#81938a",
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    color: "#2d2e2b",
    fontWeight: "500",
  },
  logoutButtonLarge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    marginBottom: 32,
    gap: 8,
  },
  logoutTextLarge: {
    fontSize: 16,
    color: "#81938a",
    fontWeight: "500",
  },
});

export default UserScreen;
