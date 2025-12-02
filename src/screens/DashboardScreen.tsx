import { View, Text } from 'react-native';
import { Button, ButtonText } from '@/components/ui/button';
import Navigation from '../navigation';
import { useNavigation } from '@react-navigation/native';
import type { RouteProp } from "@react-navigation/native";
import type { RootStackParamList } from '@/src/types/navigation';

export default function DashboardScreen({ route }: { route: RouteProp<RootStackParamList, 'Dashboard'> }) {
    const navigation = useNavigation();
    const { itemId, otherParam } = route.params;

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Dashboard Screen</Text>
            <Text>Item ID: {itemId}</Text>
            <Text>Other Param: {otherParam}</Text>
            <Button onPress={() => navigation.goBack()}>
                <ButtonText>Go Back</ButtonText>
            </Button>
        </View>
    );
}
