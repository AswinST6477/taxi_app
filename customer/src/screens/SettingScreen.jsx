// src/screens/SettingScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const SettingScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [saveHistory, setSaveHistory] = useState(true);

  const settings = [
    {
      icon: "notifications",
      label: "Push Notifications",
      type: "switch",
      value: notifications,
      onValueChange: setNotifications,
    },
    {
      icon: "moon",
      label: "Dark Mode",
      type: "switch",
      value: darkMode,
      onValueChange: setDarkMode,
    },
    {
      icon: "time",
      label: "Save Ride History",
      type: "switch",
      value: saveHistory,
      onValueChange: setSaveHistory,
    },
    { icon: "language", label: "Language", type: "link", value: "English" },
    { icon: "map", label: "Default Map", type: "link", value: "Google Maps" },
    { icon: "shield-checkmark", label: "Privacy Policy", type: "link" },
    { icon: "document-text", label: "Terms of Service", type: "link" },
    {
      icon: "information-circle",
      label: "App Version",
      type: "info",
      value: "2.0.0",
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
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content}>
        {settings.map((setting, index) => (
          <View key={index} style={styles.settingCard}>
            <View style={styles.settingLeft}>
              <View style={styles.settingIcon}>
                <Ionicons name={setting.icon} size={20} color="#50605a" />
              </View>
              <Text style={styles.settingLabel}>{setting.label}</Text>
            </View>
            <View style={styles.settingRight}>
              {setting.type === "switch" && (
                <Switch
                  value={setting.value}
                  onValueChange={setting.onValueChange}
                  trackColor={{ false: "#b9cabe", true: "#50605a" }}
                  thumbColor="#fff"
                />
              )}
              {setting.type === "link" && (
                <>
                  {setting.value && (
                    <Text style={styles.settingValue}>{setting.value}</Text>
                  )}
                  <Ionicons name="chevron-forward" size={18} color="#b9cabe" />
                </>
              )}
              {setting.type === "info" && (
                <Text style={styles.settingValue}>{setting.value}</Text>
              )}
            </View>
          </View>
        ))}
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
  content: {
    flex: 1,
    padding: 20,
  },
  settingCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ebf1ed",
    justifyContent: "center",
    alignItems: "center",
  },
  settingLabel: {
    fontSize: 15,
    color: "#2d2e2b",
    fontWeight: "500",
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  settingValue: {
    fontSize: 14,
    color: "#81938a",
  },
});

export default SettingScreen;
