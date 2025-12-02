import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, ButtonText } from '@/components/ui/button';
import type { RootStackParamList } from '@/src/types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
    const navigation = useNavigation<NavigationProp>();
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Home Screen</Text>
            <Button onPress={() => {
                navigation.navigate('Dashboard', { otherParam: 'hello' });
            }}
            >
                <ButtonText>Go to Dashboard</ButtonText>
            </Button>
      </View>
    );
  }
