import { Image, StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

export default function UserCard({ user }) {
  const dob = new Date(user.dob.date).toLocaleDateString();
  const age = user.dob.age;

  return (
    <Card style={styles.card} mode="elevated">
      <View style={styles.row}>
        <Image source={{ uri: user.picture.large }} style={styles.image} />

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{user.name.title} {user.name.first} {user.name.last}</Text>

          <View style={styles.detailRow}>
            <Icon name="calendar" size={16} color="#555" style={styles.icon} />
            <Text style={styles.detail}>{dob} ({age} years)</Text>
          </View>

          <View style={styles.detailRow}>
            <Icon name="email-outline" size={16} color="#555" style={styles.icon} />
            <Text style={styles.detail}>{user.email}</Text>
          </View>

          <View style={styles.detailRow}>
            <Icon name="phone-outline" size={16} color="#555" style={styles.icon} />
            <Text style={styles.detail}>{user.phone}</Text>
          </View>

          <View style={styles.detailRow}>
            <Icon name="map-marker-outline" size={16} color="#555" style={styles.icon} />
            <Text style={styles.detail}>{user.location.city}, {user.location.country}</Text>
          </View>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, marginVertical: 8, padding: 16, borderRadius: 14, backgroundColor: "#fff", elevation: 3 },
  row: { flexDirection: "row", alignItems: "flex-start" },
  image: { width: 70, height: 70, borderRadius: 35, marginRight: 14 },
  name: { fontSize: 18, fontWeight: "600", marginBottom: 6, color: "#1c1c1c" },
  detailRow: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  icon: { marginRight: 6 },
  detail: { fontSize: 14, color: "#555" },
});
