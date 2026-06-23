import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';

/**
 * Subtle vertical-bob animation for marketing surfaces.
 *
 * Returns an Animated.Value plus a ready-made `transform: [{ translateY }]` style
 * object so callers can drop it onto an Animated.View without per-call boilerplate.
 *
 * @param delayMs Stagger this card relative to siblings — pass 0/800/1600 etc.
 * @param distance Vertical travel in px (default 6).
 * @param durationMs Half-cycle duration in ms (default 3000 — so a full bob = 6s).
 */
export function useFloat(delayMs = 0, distance = 6, durationMs = 3000) {
  const value = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delayMs),
        Animated.timing(value, {
          toValue: -1,
          duration: durationMs,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(value, {
          toValue: 1,
          duration: durationMs,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(value, {
          toValue: 0,
          duration: durationMs,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [value, delayMs, durationMs]);

  const translateY = value.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: [-distance, 0, distance],
  });

  return {
    value,
    style: { transform: [{ translateY }] },
  };
}
