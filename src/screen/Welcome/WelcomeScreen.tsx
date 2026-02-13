import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  BackHandler,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { styles } from "./style";
import { RootStackParamList } from "../../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

export default function WelcomeScreen({ navigation }: Props) {
  const handleExitApp = () => {
    BackHandler.exitApp();
  };

  // 🎬 Animações de entrada
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const headerTranslateY = useRef(new Animated.Value(-16)).current;

  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(16)).current;

  const footerOpacity = useRef(new Animated.Value(0)).current;
  const footerTranslateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(headerOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(headerTranslateY, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(cardOpacity, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(cardTranslateY, {
          toValue: 0,
          duration: 450,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(footerOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(footerTranslateY, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [headerOpacity, headerTranslateY, cardOpacity, cardTranslateY, footerOpacity, footerTranslateY]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        {/* Cabeçalho / Marca */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: headerOpacity,
              transform: [{ translateY: headerTranslateY }],
            },
          ]}
        >
          <View>
            <View style={styles.brandRow}>
              <Text style={styles.brandSoul}>SOUL</Text>
              <Text style={styles.brandCare}>CARE</Text>
            </View>
            <Text style={styles.appTag}>Seu espaço de autocuidado diário</Text>
          </View>
        </Animated.View>

        {/* Card central */}
        <Animated.View
          style={[
            styles.card,
            {
              opacity: cardOpacity,
              transform: [{ translateY: cardTranslateY }],
            },
          ]}
        >
          <View style={styles.pill}>
            <Text style={styles.pillText}>🌱 Equilíbrio, não perfeição</Text>
          </View>

          <Text style={styles.title}>Bem-vindo(a) 💜</Text>

          <Text style={styles.subtitle}>
            Acompanhe seu humor, crie pequenas metas e celebre cada conquista.
            Nada de cobrança — só você, no seu tempo.
          </Text>

          <View style={styles.bulletList}>
            <View>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletIcon}>📊</Text>
                <Text style={styles.bulletText}>
                  Visualize sua evolução ao longo dos dias
                </Text>
              </View>
            </View>
            <View style={styles.bulletItem}>
              <Text style={styles.bulletIcon}>🧠</Text>
              <Text style={styles.bulletText}>
                Registre hábitos e momentos importantes
              </Text>
            </View>
            <View style={styles.bulletItem}>
              <Text style={styles.bulletIcon}>✨</Text>
              <Text style={styles.bulletText}>
                Recompense-se pelas pequenas vitórias
              </Text>
            </View>
          </View>

          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate("Login")}
            >
              <Text style={styles.primaryText}>Entrar</Text>
              <Text style={styles.primarySubText}>
                Acessar minha jornada
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate("Register")}
            >
              <Text style={styles.secondaryText}>Criar conta</Text>
              <Text style={styles.secondarySubText}>
                Começar do zero, no meu tempo
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Sair do aplicativo (fora do card) */}
        <TouchableOpacity
          onPress={handleExitApp}
          style={styles.exitButton}
          activeOpacity={0.7}
        >
          <Text style={styles.exitText}>Sair do aplicativo</Text>
        </TouchableOpacity>

        {/* Rodapé / mensagem suave */}
        <Animated.View
          style={[
            styles.footerContainer,
            {
              opacity: footerOpacity,
              transform: [{ translateY: footerTranslateY }],
            },
          ]}
        >
          <Text style={styles.footerTitle}>
            Tá tudo bem se hoje estiver pesado.
          </Text>
          <Text style={styles.footerText}>
            Você não precisa dar conta de tudo agora.{`\n`}
            Só de ter chegado até aqui já é um passo enorme. 💫
          </Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

