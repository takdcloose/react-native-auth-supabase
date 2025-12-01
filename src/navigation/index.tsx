import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "@/src/screens/HomeScreen";
import DashboardScreen from "@/src/screens/DashboardScreen";
import { createStaticNavigation } from "@react-navigation/native";

const Stack = createNativeStackNavigator({
    screenOptions: {
        headerStyle: { backgroundColor: 'skyblue'}
    },
    initialRouteName: "Home",
    screens: {
        Home: HomeScreen,
        Dashboard: DashboardScreen,
    },
});

const Navigations = createStaticNavigation(Stack);

export default function Navigation() {
  return (
      <Navigations />
  );
}