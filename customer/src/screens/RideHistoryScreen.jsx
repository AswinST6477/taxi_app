// src/screens/RideHistoryScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const RideHistoryScreen = ({ navigation }) => {
  const rides = [
    {
      id: 1,
      from: "Airport",
      to: "Hotel Grand",
      date: "Today",
      time: "15:30",
      price: "₹349",
      status: "completed",
    },
    {
      id: 2,
      from: "Mall",
      to: "Central Park",
      date: "Yesterday",
      time: "12:15",
      price: "₹129",
      status: "completed",
    },
    {
      id: 3,
      from: "Office",
      to: "Home",
      date: "Dec 15",
      time: "19:45",
      price: "₹89",
      status: "completed",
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
        <Text style={styles.headerTitle}>Ride History</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content}>
        {rides.map((ride) => (
          <TouchableOpacity key={ride.id} style={styles.rideCard}>
            <View style={styles.rideIcon}>
              <MaterialCommunityIcons name="car" size={28} color="#50605a" />
            </View>
            <View style={styles.rideDetails}>
              <Text style={styles.rideRoute}>
                {ride.from} → {ride.to}
              </Text>
              <Text style={styles.rideDateTime}>
                {ride.date} • {ride.time}
              </Text>
            </View>
            <View style={styles.rideRight}>
              <Text style={styles.ridePrice}>{ride.price}</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{ride.status}</Text>
              </View>
            </View>
          </TouchableOpacity>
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
  rideCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  rideIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#ebf1ed",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  rideDetails: {
    flex: 1,
  },
  rideRoute: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2d2e2b",
    marginBottom: 4,
  },
  rideDateTime: {
    fontSize: 12,
    color: "#81938a",
  },
  rideRight: {
    alignItems: "flex-end",
  },
  ridePrice: {
    fontSize: 16,
    fontWeight: "700",
    color: "#50605a",
    marginBottom: 6,
  },
  statusBadge: {
    backgroundColor: "#ebf1ed",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    color: "#50605a",
    textTransform: "capitalize",
  },
});

export default RideHistoryScreen;
