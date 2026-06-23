import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '@/theme/colors';

interface Props {
  children: React.ReactNode;
  width?: number;
  style?: ViewStyle;
  rotate?: number;
  screenBackground?: string;
}

/**
 * A static iPhone-style frame that wraps any RN children. Used in marketing
 * surfaces (landing page) to show app previews without rendering the live app.
 */
export const PhoneMockup: React.FC<Props> = ({ children, width = 280, style, rotate = 0, screenBackground }) => {
  const height = width * 2.05;
  return (
    <View style={[{ width, height, transform: [{ rotate: `${rotate}deg` }] }, style]}>
      <View style={[styles.frame, { width, height, borderRadius: width * 0.16 }]}>
        <View style={[styles.notch, { width: width * 0.4, height: width * 0.08, top: 10, left: width * 0.3, borderRadius: width * 0.04 }]} />
        <View style={[styles.screen, { borderRadius: width * 0.13, backgroundColor: screenBackground ?? colors.bg }]}>
          {children}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    backgroundColor: '#0a0a0a',
    padding: 10,
    shadowColor: '#0B1B3A',
    shadowOffset: { width: 0, height: 30 },
    shadowOpacity: 0.35,
    shadowRadius: 50,
    elevation: 12,
    position: 'relative',
  },
  notch: { position: 'absolute', backgroundColor: '#0a0a0a', zIndex: 2 },
  screen: { flex: 1, backgroundColor: colors.bg, overflow: 'hidden' },
});
