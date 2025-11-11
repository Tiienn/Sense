import { View, Text } from 'react-native';

export default function WelcomeScreen() {
  return (
    <View className="flex-1 justify-center items-center bg-background px-5">
      <Text className="text-4xl font-bold text-foreground mb-3">Welcome to Sense</Text>
      <Text className="text-lg text-foreground-muted">Somatic Mindfulness Practice</Text>
    </View>
  );
}
