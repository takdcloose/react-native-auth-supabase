import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import { Box } from '@/components/ui/box';
import { Center } from '@/components/ui/center';
import { Link, LinkText } from '@/components/ui/link';
import { supabase } from '@/src/lib/supabase';


export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigation = useNavigation();

  const handleLogin = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      console.error('Login error:', error);
    }
    setLoading(false);
  };

  return (
    <Center>
      <Box className="p-5 w-full rounded-lg">
        <Input className="my-2">
          <InputField className="text-black border-2 border-gray-500" placeholder="Email" value={email} onChangeText={setEmail} />
        </Input>
        <Input className="my-2">
          <InputField className="text-black border-2 border-gray-500" placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
        </Input>
        <Button className="my-2" onPress={handleLogin} disabled={loading} >
          <ButtonText>Login</ButtonText>
        </Button>
        <Link onPress={() => navigation.navigate('SignUp' as never)} >
          <LinkText className="mt-3 text-blue-500 text-center justify-center">Sign Up</LinkText>
        </Link>
      </Box>
    </Center>
  );
}
