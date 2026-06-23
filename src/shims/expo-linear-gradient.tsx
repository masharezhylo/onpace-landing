import React from 'react';
import { View, ViewProps } from 'react-native';

/**
 * Web-only drop-in for expo-linear-gradient's <LinearGradient>.
 * Renders a react-native-web View with a CSS linear-gradient background,
 * deriving the CSS angle from the {x,y} start/end vector (matching Expo's API).
 */
type Point = { x: number; y: number };

export interface LinearGradientProps extends ViewProps {
  colors: readonly string[];
  start?: Point;
  end?: Point;
  locations?: readonly number[];
}

function toCssAngle(start: Point = { x: 0.5, y: 0 }, end: Point = { x: 0.5, y: 1 }): number {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const deg = (Math.atan2(dy, dx) * 180) / Math.PI; // 0° points right
  return (deg + 90 + 360) % 360; // CSS 0° points up, clockwise
}

export const LinearGradient: React.FC<LinearGradientProps> = ({
  colors,
  start,
  end,
  locations,
  style,
  children,
  ...rest
}) => {
  const angle = toCssAngle(start, end);
  const stops = colors
    .map((c, i) => (locations && locations[i] != null ? `${c} ${Math.round(locations[i] * 100)}%` : c))
    .join(', ');
  const backgroundImage = `linear-gradient(${angle}deg, ${stops})`;
  return (
    <View {...rest} style={[style, { backgroundImage } as object]}>
      {children}
    </View>
  );
};

export default LinearGradient;
