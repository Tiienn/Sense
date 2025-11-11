import { View, type ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'default' | 'bordered';
}

export default function Card({ children, variant = 'bordered', style, ...props }: CardProps) {
  return (
    <View
      className={`
        bg-background-card rounded-3xl p-6
        ${variant === 'bordered' ? 'border-2 border-primary' : 'border border-border'}
      `}
      style={[
        {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 2,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}
