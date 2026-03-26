import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface AppLayoutProps extends ViewProps {
  children: React.ReactNode;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}

export function AppLayout({ children, style, edges = ['top', 'left', 'right'], ...props }: AppLayoutProps) {
  return (
    <SafeAreaView style={[styles.safe, style]} edges={edges} {...props}>
      <View style={styles.container}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fbf5f0',
  },
  container: {
    flex: 1,
    backgroundColor: '#fbf5f0',
  },
});
