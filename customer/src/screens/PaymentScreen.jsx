// src/screens/PaymentScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const PaymentScreen = ({ navigation }) => {
  const paymentMethods = [
    {
      id: 1,
      type: "Credit Card",
      last4: "4532",
      icon: "card",
      color: "#50605a",
    },
    {
      id: 2,
      type: "Google Pay",
      last4: "user@email",
      icon: "logo-google",
      color: "#2d2e2b",
    },
    {
      id: 3,
      type: "Apple Pay",
      last4: "****",
      icon: "logo-apple",
      color: "#81938a",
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
        <Text style={styles.headerTitle}>Payment Methods</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.walletCard}>
          <Text style={styles.walletTitle}>Wallet Balance</Text>
          <Text style={styles.walletBalance}>₹420</Text>
          <TouchableOpacity style={styles.addMoneyButton}>
            <Text style={styles.addMoneyText}>+ Add Money</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Saved Cards</Text>
        {paymentMethods.map((method) => (
          <TouchableOpacity key={method.id} style={styles.paymentCard}>
            <View style={[styles.paymentIcon, { backgroundColor: "#ebf1ed" }]}>
              <Ionicons name={method.icon} size={24} color={method.color} />
            </View>
            <View style={styles.paymentDetails}>
              <Text style={styles.paymentType}>{method.type}</Text>
              <Text style={styles.paymentLast4}>•••• {method.last4}</Text>
            </View>
            <Ionicons name="checkmark-circle" size={22} color="#50605a" />
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.addCardButton}>
          <Ionicons name="add-circle-outline" size={22} color="#50605a" />
          <Text style={styles.addCardText}>Add new payment method</Text>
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
  content: {
    flex: 1,
    padding: 20,
  },
  walletCard: {
    backgroundColor: "#2d2e2b",
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    alignItems: "center",
  },
  walletTitle: {
    fontSize: 14,
    color: "#ebf1ed",
    marginBottom: 8,
  },
  walletBalance: {
    fontSize: 36,
    fontWeight: "700",
    color: "#ebf1ed",
    marginBottom: 16,
  },
  addMoneyButton: {
    backgroundColor: "#50605a",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  addMoneyText: {
    color: "#ebf1ed",
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2d2e2b",
    marginBottom: 16,
  },
  paymentCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  paymentIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  paymentDetails: {
    flex: 1,
  },
  paymentType: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2d2e2b",
  },
  paymentLast4: {
    fontSize: 12,
    color: "#81938a",
    marginTop: 2,
  },
  addCardButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    gap: 8,
  },
  addCardText: {
    fontSize: 14,
    color: "#50605a",
    fontWeight: "600",
  },
});

export default PaymentScreen;
