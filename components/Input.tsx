import { TextInput, View, Text, type TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export default function Input({ label, error, style, ...props }: InputProps) {
  return (
    <View className="w-full">
      {label && <Text className="text-foreground font-medium mb-2 text-base">{label}</Text>}
      <TextInput
        className={`
          bg-background-card rounded-2xl px-4 py-3 text-base text-foreground
          border-2
          ${error ? 'border-red-500' : 'border-border'}
        `}
        placeholderTextColor="#a0a0a0"
        style={[
          {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 1,
          },
          style,
        ]}
        {...props}
      />
      {error && <Text className="text-red-500 text-sm mt-1 ml-1">{error}</Text>}
    </View>
  );
}
