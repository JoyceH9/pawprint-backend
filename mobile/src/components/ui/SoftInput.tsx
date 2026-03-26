import React, { useState } from 'react';
import { TextInput, View, TextInputProps, StyleSheet } from 'react-native';

interface SoftInputProps extends TextInputProps {
  containerStyle?: object;
}

export function SoftInput({ containerStyle, style, ...props }: SoftInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      style={[
        styles.container,
        focused && styles.focused,
        containerStyle,
      ]}
    >
      <TextInput
        style={[styles.input, style]}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholderTextColor="#5e5b57"
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e2dcd6',
    borderRadius: 12,
    borderLeftWidth: 2,
    borderLeftColor: 'transparent',
    borderTopWidth: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    paddingHorizontal: 16,
    paddingVertical: 4,
    marginBottom: 12,
  },
  focused: {
    borderLeftColor: '#805100',
  },
  input: {
    fontSize: 15,
    color: '#302e2b',
    paddingVertical: 12,
    fontFamily: 'BeVietnamPro_400Regular',
  },
});
