import { createUserWithEmailAndPassword } from "firebase/auth";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import { auth } from "../firebase";

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  useEffect(() => {
    if (confirmPassword && password !== confirmPassword) setError("Passwords do not match");
    else if (email && !isValidEmail(email)) setError("Invalid email");
    else setError("");
  }, [password, confirmPassword, email]);

  const handleSignup = async () => {
    if (!email || !password || !confirmPassword) { setError("Please fill all fields."); return; }
    if (!isValidEmail(email)) { setError("Invalid email"); return; }
    if (password !== confirmPassword) { setError("Passwords do not match"); return; }

    setError("");
    setLoading(true);

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigation.replace("Users");
    } catch (err) {
      if (err.code === "auth/email-already-in-use") setError("Email already in use");
      else if (err.code === "auth/invalid-email") setError("Invalid email");
      else if (err.code === "auth/weak-password") setError("Password should be at least 6 characters");
      else setError("Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.innerContainer}>
        <Text style={styles.title}>Create Account ✨</Text>
        <Text style={styles.subtitle}>Sign up to get started</Text>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          left={<TextInput.Icon icon="email" />}
          style={styles.input}
          mode="outlined"
          textColor="#333"
          placeholderTextColor="#888"
        />

        <TextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          left={<TextInput.Icon icon="lock" />}
          right={<TextInput.Icon icon={showPassword ? "eye" : "eye-off"} onPress={() => setShowPassword(!showPassword)} />}
          style={styles.input}
          mode="outlined"
          textColor="#333"
          placeholderTextColor="#888"
        />

        <TextInput
          label="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={!showConfirmPassword}
          left={<TextInput.Icon icon="lock" />}
          right={<TextInput.Icon icon={showConfirmPassword ? "eye" : "eye-off"} onPress={() => setShowConfirmPassword(!showConfirmPassword)} />}
          style={styles.input}
          mode="outlined"
          textColor="#333"
          placeholderTextColor="#888"
        />

        <Button
          mode="contained"
          onPress={handleSignup}
          loading={loading}
          disabled={!email || !password || !confirmPassword || password !== confirmPassword || !isValidEmail(email) || loading}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Sign Up
        </Button>

        <Button onPress={() => navigation.goBack()} disabled={loading}>
          Already have an account? Login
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
