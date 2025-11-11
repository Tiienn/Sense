import { Modal as RNModal, View, TouchableOpacity, Text, type ModalProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface CustomModalProps extends ModalProps {
  children: React.ReactNode;
  title?: string;
  onClose?: () => void;
  showCloseButton?: boolean;
}

export default function Modal({
  children,
  title,
  onClose,
  showCloseButton = true,
  ...props
}: CustomModalProps) {
  return (
    <RNModal
      animationType="slide"
      transparent={false}
      statusBarTranslucent
      {...props}
    >
      <SafeAreaView className="flex-1 bg-background">
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4 border-b border-border">
          <View className="w-10" />
          {title && (
            <Text className="text-xl font-bold text-foreground">{title}</Text>
          )}
          {showCloseButton ? (
            <TouchableOpacity onPress={onClose} className="w-10 items-end">
              <Text className="text-2xl text-foreground-muted">×</Text>
            </TouchableOpacity>
          ) : (
            <View className="w-10" />
          )}
        </View>

        {/* Content */}
        <View className="flex-1">
          {children}
        </View>
      </SafeAreaView>
    </RNModal>
  );
}
