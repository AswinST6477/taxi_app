// src/screens/HomeScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Animated,
  Modal,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import MapView, { Marker } from "react-native-maps";

const { width, height } = Dimensions.get("window");

const HomeScreen = () => {
  const navigation = useNavigation();
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [selectedRide, setSelectedRide] = useState("economy");
  const [modalVisible, setModalVisible] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const fadeAnim = new Animated.Value(0);

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const rideTypes = [
    {
      id: "economy",
      name: "Economy",
      icon: "car-hatchback",
      price: "₹49",
      time: "2 min",
      capacity: 4,
      color: "#50605a",
      description: "Affordable, everyday rides",
    },
    {
      id: "premium",
      name: "Premium",
      icon: "car-convertible",
      price: "₹89",
      time: "4 min",
      capacity: 4,
      color: "#81938a",
      description: "Luxury cars, premium experience",
    },
    {
      id: "auto",
      name: "Auto",
      icon: "auto-rickshaw",
      price: "₹29",
      time: "5 min",
      capacity: 3,
      color: "#b9cabe",
      description: "Quick rides for short distances",
    },
    {
      id: "bike",
      name: "Bike",
      icon: "motorbike",
      price: "₹19",
      time: "3 min",
      capacity: 1,
      color: "#2d2e2b",
      description: "Fastest way to reach",
    },
  ];

  const savedPlaces = [
    {
      id: 1,
      name: "Home",
      address: "42B, Palm Grove Colony",
      icon: "home",
      gradient: ["#50605a", "#81938a"],
    },
    {
      id: 2,
      name: "Office",
      address: "WeWork Galaxy, 3rd Floor",
      icon: "briefcase",
      gradient: ["#81938a", "#b9cabe"],
    },
    {
      id: 3,
      name: "Gym",
      address: "Fitness First, Andheri",
      icon: "fitness",
      gradient: ["#2d2e2b", "#50605a"],
    },
  ];

  const recentRides = [
    {
      id: 1,
      from: "Airport",
      to: "Hotel Grand",
      price: "₹349",
      time: "15:30",
      date: "Today",
    },
    {
      id: 2,
      from: "Mall",
      to: "Central Park",
      price: "₹129",
      time: "12:15",
      date: "Yesterday",
    },
  ];

  const handleFindRide = () => {
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ebf1ed" />

      <Animated.View style={{ opacity: fadeAnim, flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.openDrawer()}
              style={styles.menuButton}
              activeOpacity={0.7}
            >
              <Ionicons name="menu" size={28} color="#2d2e2b" />
            </TouchableOpacity>
            <View>
              <Text style={styles.greeting}>Good evening,</Text>
              <Text style={styles.userName}>Rahul Sharma</Text>
            </View>
            <TouchableOpacity style={styles.walletButton}>
              <View style={styles.walletInner}>
                <Ionicons name="wallet-outline" size={20} color="#50605a" />
                <Text style={styles.walletAmount}>₹420</Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.locationCard}>
            <View style={styles.locationContainer}>
              <View style={styles.locationIconColumn}>
                <View
                  style={[styles.locationDot, { backgroundColor: "#50605a" }]}
                />
                <View style={styles.dashedLine} />
                <View
                  style={[styles.locationDot, { backgroundColor: "#b9cabe" }]}
                />
              </View>

              <View style={styles.locationInputColumn}>
                <View style={styles.inputWrapper}>
                  <Ionicons name="location-sharp" size={18} color="#50605a" />
                  <TextInput
                    style={styles.locationInput}
                    placeholder="Current location"
                    placeholderTextColor="#81938a"
                    value={pickup}
                    onChangeText={setPickup}
                  />
                </View>

                <View style={styles.inputWrapper}>
                  <Ionicons name="navigate-circle" size={18} color="#b9cabe" />
                  <TextInput
                    style={styles.locationInput}
                    placeholder="Where to?"
                    placeholderTextColor="#81938a"
                    value={dropoff}
                    onChangeText={setDropoff}
                  />
                </View>
              </View>

              <TouchableOpacity
                style={styles.swapButton}
                onPress={() => {
                  const temp = pickup;
                  setPickup(dropoff);
                  setDropoff(temp);
                }}
              >
                <Ionicons name="swap-vertical" size={22} color="#2d2e2b" />
              </TouchableOpacity>
            </View>

            <View style={styles.promoBanner}>
              <Ionicons name="ticket" size={24} color="#50605a" />
              <Text style={styles.promoText}>
                FLAT 50% OFF on first ride • Use code: FIRST50
              </Text>
              <TouchableOpacity>
                <Text style={styles.applyText}>Apply</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.findRideButton}
              onPress={handleFindRide}
            >
              <Text style={styles.findRideText}>Find a ride</Text>
              <Ionicons name="arrow-forward" size={20} color="#ebf1ed" />
            </TouchableOpacity>
          </View>

          <View style={styles.mapSection}>
            <Text style={styles.sectionTitle}>Live tracking</Text>
            <View style={styles.mapContainer}>
              <MapView
                style={styles.map}
                initialRegion={{
                  latitude: 19.076,
                  longitude: 72.8777,
                  latitudeDelta: 0.0922,
                  longitudeDelta: 0.0421,
                }}
              >
                <Marker
                  coordinate={{ latitude: 19.076, longitude: 72.8777 }}
                  title="You are here"
                />
              </MapView>
              <View style={styles.mapOverlay}>
                <TouchableOpacity style={styles.mapButton}>
                  <Ionicons name="navigate" size={20} color="#2d2e2b" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.rideSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Choose your ride</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>See all</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.rideOptions}
              contentContainerStyle={styles.rideOptionsContent}
            >
              {rideTypes.map((ride) => (
                <TouchableOpacity
                  key={ride.id}
                  style={[
                    styles.rideCard,
                    selectedRide === ride.id && styles.rideCardActive,
                  ]}
                  onPress={() => setSelectedRide(ride.id)}
                  activeOpacity={0.8}
                >
                  <MaterialCommunityIcons
                    name={ride.icon}
                    size={42}
                    color={selectedRide === ride.id ? "#2d2e2b" : "#81938a"}
                  />
                  <Text
                    style={[
                      styles.rideName,
                      selectedRide === ride.id && styles.rideNameActive,
                    ]}
                  >
                    {ride.name}
                  </Text>
                  <Text style={styles.ridePrice}>{ride.price}</Text>
                  <Text style={styles.rideTime}>{ride.time}</Text>
                  <View style={styles.rideCapacity}>
                    <Ionicons name="person" size={12} color="#81938a" />
                    <Text style={styles.capacityText}>{ride.capacity}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.savedPlacesSection}>
            <Text style={styles.sectionTitle}>Saved places</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.savedPlacesScroll}
            >
              {savedPlaces.map((place) => (
                <TouchableOpacity
                  key={place.id}
                  style={styles.savedPlaceCard}
                  activeOpacity={0.7}
                >
                  <View style={styles.savedPlaceIcon}>
                    <Ionicons name={place.icon} size={24} color="#ebf1ed" />
                  </View>
                  <Text style={styles.savedPlaceName}>{place.name}</Text>
                  <Text style={styles.savedPlaceAddress} numberOfLines={1}>
                    {place.address}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.recentSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent rides</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>View history</Text>
              </TouchableOpacity>
            </View>
            {recentRides.map((ride) => (
              <TouchableOpacity key={ride.id} style={styles.recentCard}>
                <View style={styles.recentIcon}>
                  <MaterialCommunityIcons
                    name="car"
                    size={24}
                    color="#50605a"
                  />
                </View>
                <View style={styles.recentDetails}>
                  <Text style={styles.recentRoute}>
                    {ride.from} → {ride.to}
                  </Text>
                  <Text style={styles.recentTime}>
                    {ride.date} • {ride.time}
                  </Text>
                </View>
                <View style={styles.recentPrice}>
                  <Text style={styles.priceText}>{ride.price}</Text>
                  <Ionicons name="chevron-forward" size={18} color="#b9cabe" />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              © 2024 RideSwift • Safe rides, happy journeys
            </Text>
          </View>
        </ScrollView>
      </Animated.View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Confirm your ride</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#2d2e2b" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalRoute}>
              <View style={styles.modalRouteItem}>
                <View
                  style={[styles.modalDot, { backgroundColor: "#50605a" }]}
                />
                <Text style={styles.modalLocation}>
                  {pickup || "Your location"}
                </Text>
              </View>
              <View style={styles.modalRouteLine} />
              <View style={styles.modalRouteItem}>
                <View
                  style={[styles.modalDot, { backgroundColor: "#b9cabe" }]}
                />
                <Text style={styles.modalLocation}>
                  {dropoff || "Destination"}
                </Text>
              </View>
            </View>

            <View style={styles.modalRideInfo}>
              <MaterialCommunityIcons
                name={rideTypes.find((r) => r.id === selectedRide)?.icon}
                size={40}
                color="#50605a"
              />
              <View style={styles.modalRideDetails}>
                <Text style={styles.modalRideName}>
                  {rideTypes.find((r) => r.id === selectedRide)?.name}
                </Text>
                <Text style={styles.modalRideDesc}>
                  {rideTypes.find((r) => r.id === selectedRide)?.description}
                </Text>
              </View>
              <Text style={styles.modalPrice}>
                {rideTypes.find((r) => r.id === selectedRide)?.price}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={() => {
                setModalVisible(false);
                alert("Ride confirmed!");
              }}
            >
              <Text style={styles.confirmButtonText}>Confirm Ride</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingTop: 10,
    paddingBottom: 20,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#2d2e2b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  greeting: {
    fontSize: 14,
    color: "#81938a",
    letterSpacing: 0.5,
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2d2e2b",
    marginTop: 2,
  },
  walletButton: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    shadowColor: "#2d2e2b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  walletInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  walletAmount: {
    fontSize: 16,
    fontWeight: "600",
    color: "#50605a",
  },
  locationCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 20,
    shadowColor: "#2d2e2b",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  locationContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },
  locationIconColumn: {
    alignItems: "center",
    marginRight: 16,
    paddingTop: 8,
  },
  locationDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  dashedLine: {
    width: 2,
    height: 40,
    backgroundColor: "#b9cabe",
    marginVertical: 8,
    opacity: 0.5,
  },
  locationInputColumn: {
    flex: 1,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ebf1ed",
    gap: 12,
  },
  locationInput: {
    flex: 1,
    fontSize: 16,
    color: "#2d2e2b",
    padding: 0,
  },
  swapButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ebf1ed",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },
  promoBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ebf1ed",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    gap: 12,
  },
  promoText: {
    flex: 1,
    fontSize: 12,
    color: "#50605a",
    fontWeight: "500",
  },
  applyText: {
    fontSize: 12,
    color: "#2d2e2b",
    fontWeight: "700",
  },
  findRideButton: {
    backgroundColor: "#2d2e2b",
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  findRideText: {
    color: "#ebf1ed",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  mapSection: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2d2e2b",
    marginBottom: 12,
  },
  mapContainer: {
    height: 180,
    borderRadius: 20,
    overflow: "hidden",
    position: "relative",
  },
  map: {
    flex: 1,
  },
  mapOverlay: {
    position: "absolute",
    bottom: 12,
    right: 12,
  },
  mapButton: {
    backgroundColor: "#fff",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#2d2e2b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  rideSection: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: "#81938a",
    fontWeight: "500",
  },
  rideOptions: {
    marginHorizontal: -20,
  },
  rideOptionsContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  rideCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
    width: 110,
    shadowColor: "#2d2e2b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  rideCardActive: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#50605a",
    transform: [{ scale: 1.02 }],
  },
  rideName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#81938a",
    marginTop: 8,
    marginBottom: 4,
  },
  rideNameActive: {
    color: "#2d2e2b",
  },
  ridePrice: {
    fontSize: 16,
    fontWeight: "700",
    color: "#50605a",
  },
  rideTime: {
    fontSize: 11,
    color: "#b9cabe",
    marginTop: 2,
  },
  rideCapacity: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 6,
  },
  capacityText: {
    fontSize: 10,
    color: "#81938a",
  },
  savedPlacesSection: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  savedPlacesScroll: {
    marginHorizontal: -20,
  },
  savedPlaceCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginLeft: 20,
    width: 140,
    shadowColor: "#2d2e2b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  savedPlaceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#50605a",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  savedPlaceName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2d2e2b",
    marginBottom: 4,
  },
  savedPlaceAddress: {
    fontSize: 11,
    color: "#81938a",
  },
  recentSection: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  recentCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#2d2e2b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  recentIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#ebf1ed",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  recentDetails: {
    flex: 1,
  },
  recentRoute: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2d2e2b",
    marginBottom: 4,
  },
  recentTime: {
    fontSize: 12,
    color: "#81938a",
  },
  recentPrice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  priceText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#50605a",
  },
  footer: {
    paddingVertical: 32,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#b9cabe",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#ebf1ed",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    minHeight: 400,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2d2e2b",
  },
  modalRoute: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  modalRouteItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  modalDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  modalRouteLine: {
    width: 2,
    height: 30,
    backgroundColor: "#b9cabe",
    marginLeft: 3,
    marginVertical: 8,
  },
  modalLocation: {
    fontSize: 14,
    color: "#2d2e2b",
    flex: 1,
  },
  modalRideInfo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  modalRideDetails: {
    flex: 1,
    marginLeft: 12,
  },
  modalRideName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2d2e2b",
  },
  modalRideDesc: {
    fontSize: 12,
    color: "#81938a",
    marginTop: 2,
  },
  modalPrice: {
    fontSize: 18,
    fontWeight: "700",
    color: "#50605a",
  },
  confirmButton: {
    backgroundColor: "#2d2e2b",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  confirmButtonText: {
    color: "#ebf1ed",
    fontSize: 16,
    fontWeight: "700",
  },
});

export default HomeScreen;
