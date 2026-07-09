import React, { useEffect } from 'react';
import {
  View,
  Animated,
  StyleSheet,
  Text,
} from 'react-native';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const scaleAnim = React.useRef(new Animated.Value(0.3)).current;
  const rotateAnim = React.useRef(new Animated.Value(0)).current;
  const opacityAnim = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Animate icon scaling in and rotating
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
    ]).start();

    // Hold and then fade out
    const timer = setTimeout(() => {
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        onFinish();
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [scaleAnim, rotateAnim, opacityAnim, onFinish]);

  const rotateInterpolation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('./iconLogo.png')}
        style={[
          styles.icon,
          {
            transform: [
              { scale: scaleAnim },
              { rotate: rotateInterpolation },
            ],
            opacity: opacityAnim,
          },
        ]}
      />
      <Animated.Text
        style={[
          styles.text,
          {
            opacity: opacityAnim,
          },
        ]}
      >
        OLASTUTE
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  icon: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
  text: {
    marginTop: 2,
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
    letterSpacing: 2,
  },
});
