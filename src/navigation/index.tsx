import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "@/src/screens/HomeScreen";
import DashboardScreen from "@/src/screens/DashboardScreen";
import { createStaticNavigation } from "@react-navigation/native";
import { Button, ButtonText } from "@/components/ui/button";

const Stack = createNativeStackNavigator({
    screenOptions: {
        headerStyle: { backgroundColor: 'skyblue' },
        headerTitleAlign: 'center',
    },
    initialRouteName: "Home",
    screens: {
        Home: {
            screen: HomeScreen,
            options: {
                title: 'My Home',
                headerRight: () => (
                    <Button onPress={() => alert('This is a button!')}>
                        <ButtonText>Info</ButtonText>
                    </Button>),
            },
        },
        Dashboard: {
            screen: DashboardScreen,
            initialParams: { itemId: 1, otherParam: 'test' },
        },
    },
});

const Navigations = createStaticNavigation(Stack);

export default function Navigation() {
    return (
        <Navigations />
    );
}