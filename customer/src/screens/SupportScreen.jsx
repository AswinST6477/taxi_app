// src/screens/SupportScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const SupportScreen = ({ navigation }) => {
  const faqs = [
    {
      question: "How to book a ride?",
      answer:
        "Simply enter your pickup and drop location, choose your ride type, and confirm.",
    },
    {
      question: "How to cancel a ride?",
      answer: "Go to your active ride and tap on cancel button.",
    },
    {
      question: "Payment methods accepted?",
      answer: "We accept all major credit cards, UPI, and wallet payments.",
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
        <Text style={styles.headerTitle}>Support</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.contactCard}>
          <Ionicons name="headset" size={48} color="#50605a" />
          <Text style={styles.contactTitle}>24/7 Customer Support</Text>
          <Text style={styles.contactSubtitle}>
            We're here to help you anytime
          </Text>
          <TouchableOpacity style={styles.callButton}>
            <Ionicons name="call" size={20} color="#ebf1ed" />
            <Text style={styles.callButtonText}>Call Support</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.chatSection}>
          <Text style={styles.sectionTitle}>Chat with us</Text>
          <View style={styles.chatInputContainer}>
            <TextInput
              style={styles.chatInput}
              placeholder="Type your message..."
              placeholderTextColor="#b9cabe"
            />
            <TouchableOpacity style={styles.sendButton}>
              <Ionicons name="send" size={20} color="#ebf1ed" />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {faqs.map((faq, index) => (
          <TouchableOpacity key={index} style={styles.faqCard}>
            <Text style={styles.faqQuestion}>{faq.question}</Text>
            <Text style={styles.faqAnswer}>{faq.answer}</Text>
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
  contactCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 24,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2d2e2b",
    marginTop: 12,
    marginBottom: 4,
  },
  contactSubtitle: {
    fontSize: 13,
    color: "#81938a",
    marginBottom: 20,
  },
  callButton: {
    backgroundColor: "#50605a",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  callButtonText: {
    color: "#ebf1ed",
    fontWeight: "600",
  },
  chatSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2d2e2b",
    marginBottom: 12,
  },
  chatInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  chatInput: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 18,
    paddingVertical: 12,
    fontSize: 14,
    color: "#2d2e2b",
  },
  sendButton: {
    backgroundColor: "#2d2e2b",
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  faqCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2d2e2b",
    marginBottom: 6,
  },
  faqAnswer: {
    fontSize: 13,
    color: "#81938a",
    lineHeight: 18,
  },
});

export default SupportScreen;
