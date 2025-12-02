import { StatusBar } from 'expo-status-bar';
import Navigation from "@/src/navigation";
import { StyleSheet } from 'react-native';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { AuthProvider } from '@/src/provider/AuthProvider';
import '@/global.css';

export default function App() {
  return (
    <GluestackUIProvider mode="dark">
      <AuthProvider>
        <Navigation />
      </AuthProvider>
    </GluestackUIProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
