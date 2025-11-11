import { View, Text, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { useState } from 'react';

interface DropdownProps {
  label: string;
  value: string;
  options: readonly string[];
  onSelect: (value: string) => void;
  placeholder?: string;
}

export default function Dropdown({
  label,
  value,
  options,
  onSelect,
  placeholder = 'Select...',
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (item: string) => {
    onSelect(item);
    setIsOpen(false);
  };

  return (
    <View className="w-full">
      <Text className="text-foreground font-medium mb-2 text-base">{label}</Text>

      {/* Trigger Button */}
      <TouchableOpacity
        className="bg-background-card rounded-2xl px-4 py-3 border-2 border-border"
        onPress={() => setIsOpen(true)}
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
          elevation: 1,
        }}
      >
        <Text className={value ? 'text-foreground' : 'text-foreground-light'}>
          {value || placeholder}
        </Text>
      </TouchableOpacity>

      {/* Modal with Options */}
      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableOpacity
          className="flex-1 bg-black/50"
          activeOpacity={1}
          onPress={() => setIsOpen(false)}
        >
          <View className="flex-1 justify-center px-6">
            <TouchableOpacity
              activeOpacity={1}
              onPress={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-h-96 overflow-hidden"
            >
              {/* Header */}
              <View className="px-6 py-4 border-b border-border">
                <Text className="text-lg font-semibold text-foreground">{label}</Text>
              </View>

              {/* Options List */}
              <ScrollView className="max-h-80">
                {options.map((item) => (
                  <TouchableOpacity
                    key={item}
                    className={`px-6 py-4 border-b border-border-light ${
                      value === item ? 'bg-secondary' : ''
                    }`}
                    onPress={() => handleSelect(item)}
                  >
                    <Text
                      className={`text-base ${
                        value === item
                          ? 'text-primary font-semibold'
                          : 'text-foreground'
                      }`}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {/* Cancel Button */}
              <TouchableOpacity
                className="px-6 py-4 border-t border-border"
                onPress={() => setIsOpen(false)}
              >
                <Text className="text-center text-primary font-semibold text-base">
                  Cancel
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
