import { signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, RefreshControl, StyleSheet, View } from "react-native";
import { ActivityIndicator, Button, Text, TextInput } from "react-native-paper";
import UserCard from "../components/UserCard";
import { auth } from "../firebase";

export default function UserListScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const userEmail = auth.currentUser?.email;

  const fetchUsers = async () => {
    try {
      setRefreshing(true);
      const response = await fetch("https://randomuser.me/api/?results=1000");
      const data = await response.json();
      setUsers(data.results);
      setFilteredUsers(data.results);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace("Login");
  };

  useEffect(() => {
    if (!searchQuery) setFilteredUsers(users);
    else {
      const query = searchQuery.toLowerCase();
      const filtered = users.filter((user) => {
        const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
        const location = `${user.location.city}, ${user.location.country}`.toLowerCase();
        const email = user.email.toLowerCase();
        return fullName.includes(query) || location.includes(query) || email.includes(query);
      });
      setFilteredUsers(filtered);
    }
  }, [searchQuery, users]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 10, color: "#555" }}>Fetching users...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.topBar}>
        <Text style={styles.welcomeText}>Hello! <Text style={styles.emailText}>{userEmail}</Text></Text>
        <Button mode="outlined" onPress={handleLogout} style={styles.logoutButton} textColor="#d9534f">
          Logout
        </Button>
      </View>

      <TextInput
        placeholder="Search by name, email or location"
        value={searchQuery}
        onChangeText={setSearchQuery}
        mode="outlined"
        style={styles.searchInput}
      />

      <FlatList
        data={filteredUsers}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <UserCard user={item} />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchUsers} />}
        contentContainerStyle={{ paddingBottom: 80 }}
        keyboardShouldPersistTaps="handled"
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f7" },
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12, backgroundColor: "#fff", elevation: 2, borderBottomColor: "#eee", borderBottomWidth: 1 },
  welcomeText: { color: "#333", fontSize: 18, fontWeight: "bold" },
  emailText: { fontSize: 14, fontStyle: "italic", color: "#555" },
  logoutButton: { borderColor: "#d9534f", borderRadius: 6 },
  searchInput: { margin: 16, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
