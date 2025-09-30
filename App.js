import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider as PaperProvider, DefaultTheme as PaperTheme } from "react-native-paper";

import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import UserListScreen from "./screens/UserListScreen";

const Stack = createNativeStackNavigator();

const theme = {
  ...PaperTheme,
  colors: {
    ...PaperTheme.colors,
    primary: "#1f6feb",
    accent: "#1f6feb",
    background: "#f2f2f7",
    surface: "#ffffff",
    text: "#1c1c1c",
    placeholder: "#888",
  },
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <NavigationContainer theme={DefaultTheme}>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Users" component={UserListScreen} options={{ title: "Ezo Technologies" }} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
