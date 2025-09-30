import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput, useTheme } from "react-native-paper";
import { auth } from "../firebase";

export default function LoginScreen({ navigation }) {
  const { colors } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleLogin = async () => {
    if (!email && !password) { setError("Please enter your email and password."); return; }
    if (!email) { setError("Please enter your email."); return; }
    if (!isValidEmail(email)) { setError("Invalid email format."); return; }
    if (!password) { setError("Please enter your password."); return; }

    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.replace("Users");
    } catch (err) {
      switch (err.code) {
        case "auth/invalid-credential": setError("Invalid email or password"); break;
        case "auth/invalid-email": setError("Please Enter a Valid email or password."); break;
        default: setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.innerContainer}>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Log in to continue</Text>

        <TextInput
          label="Email"
          value={email}
          onChangeText={(text) => { setEmail(text); setError(""); }}
          keyboardType="email-address"
          autoCapitalize="none"
          left={<TextInput.Icon icon="email" />}
          style={styles.input}
          mode="outlined"
          textColor="#333"
          placeholderTextColor="#888"
        />

        <TextInput
          label="Password"
          value={password}
          onChangeText={(text) => { setPassword(text); setError(""); }}
          secureTextEntry={!showPassword}
          left={<TextInput.Icon icon="lock" />}
          right={<TextInput.Icon icon={showPassword ? "eye" : "eye-off"} onPress={() => setShowPassword(!showPassword)} />}
          style={styles.input}
          mode="outlined"
          textColor="#333"
          placeholderTextColor="#888"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button
          mode="contained"
          onPress={handleLogin}
          loading={loading}
          disabled={loading}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Login
        </Button>

        <Button mode="text" onPress={() => navigation.navigate("Signup")} textColor={colors.primary} disabled={loading}>
          Don’t have an account? Sign Up
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "#f2f2f7" },
  innerContainer: { marginHorizontal: 24, padding: 20, backgroundColor: "#fff", borderRadius: 16, elevation: 4 },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 4, color: "#1c1c1c" },
  subtitle: { fontSize: 16, color: "#555", marginBottom: 20 },
  input: { marginBottom: 12, backgroundColor: "#fff" },
  error: { color: "#d9534f", marginBottom: 8 },
  button: { marginTop: 12, borderRadius: 8 },
  buttonContent: { paddingVertical: 6 },
});
