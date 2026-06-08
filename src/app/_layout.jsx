
import { Stack } from 'expo-router';


export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#C1440E' },
        headerTintColor: '#FDF6EC',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    />
  );
}