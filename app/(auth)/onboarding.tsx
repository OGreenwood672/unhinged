
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Onboarding() {
  const router = useRouter();

  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem('sessionToken');
      if (token) {
        router.replace('/(tabs)/judge');
      } else {
        router.replace('/(auth)/sign-in');
      }
    };

    checkToken();
  }, []);

  return null;
}
