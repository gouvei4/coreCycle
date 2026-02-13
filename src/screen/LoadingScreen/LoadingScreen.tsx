import React, { useEffect, useRef } from "react";
import { Text, Animated, Easing } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./style";

export default function LoadingScreen() {
  const scale = useRef(new Animated.Value(0.9)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animação de “respiração” da logo
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.9,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    // Fade-in inicial
    const fadeIn = Animated.timing(opacity, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    });

    // Círculo girando
    const spin = Animated.loop(
      Animated.timing(rotate, {
        toValue: 1,
        duration: 1400,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    Animated.parallel([pulse, fadeIn, spin]).start();

    return () => {
      pulse.stop();
      spin.stop();
    };
  }, []);

  const spinInterpolate = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          { transform: [{ scale }], opacity },
        ]}
      >
        {/* Logo “Soulcare” em duas linhas */}
        <Text style={styles.logoSoul}>Soul</Text>
        <Text style={styles.logoCare}>care</Text>

        <Text style={styles.slogan}>Equilíbrio emocional diário</Text>

        {/* Loading circular girando */}
        <Animated.View
          style={[
            styles.loaderCircle,
            { transform: [{ rotate: spinInterpolate }] },
          ]}
        />

        <Text style={styles.loadingText}>Carregando sua experiência...</Text>
      </Animated.View>
    </SafeAreaView>
  );
}

