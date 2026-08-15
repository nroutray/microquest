import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { Colors } from '@/constants/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export const SPIN_DURATION_MS = 2400;

/**
 * Circular scan wheel: a dim track with a gold arc that fills over the spin
 * duration, plus an orbiting marker. Markers sit inside the ring so they
 * never touch the stroke.
 */
export function SpinWheel({
  size = 260,
  spinning,
  children,
}: {
  size?: number;
  spinning: boolean;
  children: ReactNode;
}) {
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = useSharedValue(0);
  const rotation = useSharedValue(0);

  useEffect(() => {
    if (spinning) {
      progress.value = 0;
      progress.value = withTiming(1, {
        duration: SPIN_DURATION_MS,
        easing: Easing.inOut(Easing.cubic),
      });
      rotation.value = 0;
      rotation.value = withRepeat(
        withTiming(360, { duration: 900, easing: Easing.linear }),
        -1,
        false
      );
    } else {
      cancelAnimation(rotation);
      rotation.value = withTiming(0, { duration: 250 });
      progress.value = withTiming(0, { duration: 350 });
    }

    return () => {
      cancelAnimation(rotation);
      cancelAnimation(progress);
    };
  }, [spinning, progress, rotation]);

  const arcProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progress.value),
  }));

  const markerStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const markerInset = size * 0.14;

  return (
    <View style={[styles.wrapper, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={Colors.track}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={Colors.gold}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          animatedProps={arcProps}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>

      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, styles.markerLayer, markerStyle]}>
        <View style={[styles.markerTrack, { margin: markerInset }]}>
          <View style={[styles.marker, styles.markerTop]} />
          <View style={[styles.marker, styles.markerRight]} />
          <View style={[styles.marker, styles.markerBottom]} />
          <View style={[styles.marker, styles.markerLeft]} />
        </View>
      </Animated.View>

      <View pointerEvents="box-none" style={[StyleSheet.absoluteFill, styles.center]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  markerLayer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerTrack: {
    flex: 1,
    alignSelf: 'stretch',
  },
  marker: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.goldDim,
  },
  markerTop: {
    top: 0,
    left: '50%',
    marginLeft: -3,
  },
  markerBottom: {
    bottom: 0,
    left: '50%',
    marginLeft: -3,
  },
  markerLeft: {
    left: 0,
    top: '50%',
    marginTop: -3,
  },
  markerRight: {
    right: 0,
    top: '50%',
    marginTop: -3,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 52,
  },
});
