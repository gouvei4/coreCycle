import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { styles } from "./style";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSenha, setShowSenha] = useState(false);

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert("Ops", "Preencha e-mail e senha.");
      return;
    }

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email.trim(), senha);
      // Se você estiver usando onAuthStateChanged no App, 
      // aqui não precisa de navigation.replace("Home")
    } catch (error: any) {
      console.log(error);
      let msg = "Não foi possível entrar.";
      if (error.code === "auth/invalid-credential") {
        msg = "E-mail ou senha inválidos.";
      }
      if (error.code === "auth/too-many-requests") {
        msg = "Muitas tentativas. Tente novamente em alguns minutos.";
      }
      Alert.alert("Erro", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.inner}>
            {/* Cabeçalho com logo Soulcare */}
            <View style={styles.header}>
              <View style={styles.brandRow}>
                <Text style={styles.brandSoul}>SOUL</Text>
                <Text style={styles.brandCare}>CARE</Text>
              </View>
              <Text style={styles.appTag}>
                Seu espaço de autocuidado diário
              </Text>
            </View>

            {/* Card de login */}
            <View style={styles.card}>
              <Text style={styles.title}>Que bom te ver de novo 💜</Text>
              <Text style={styles.subtitle}>
                Faça login para continuar acompanhando seu cuidado diário.
              </Text>

              <View style={styles.form}>
                <Text style={styles.label}>E-mail</Text>
                <TextInput
                  style={styles.input}
                  placeholder="voce@email.com"
                  placeholderTextColor="#6B7280"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />

                <Text style={styles.label}>Senha</Text>
                <View style={styles.passwordWrapper}>
                  <TextInput
                    style={[styles.input, { flex: 1, marginBottom: 0 }]}
                    placeholder="Sua senha"
                    placeholderTextColor="#6B7280"
                    secureTextEntry={!showSenha}
                    value={senha}
                    onChangeText={setSenha}
                  />
                  <TouchableOpacity
                    onPress={() => setShowSenha((prev) => !prev)}
                    style={styles.toggleSenhaButton}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.toggleSenhaText}>
                      {showSenha ? "Ocultar" : "Mostrar"}
                    </Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.helperText}>
                  Tudo bem se hoje estiver difícil. Você não precisa ser
                  perfeito(a), só continuar tentando. 🌙
                </Text>

                <TouchableOpacity
                  style={[styles.button, loading && { opacity: 0.6 }]}
                  onPress={handleLogin}
                  disabled={loading}
                  activeOpacity={0.8}
                >
                  <Text style={styles.buttonText}>
                    {loading ? "Entrando..." : "Entrar"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => navigation.navigate("Register")}
                  activeOpacity={0.8}
                >
                  <Text style={styles.linkText}>
                    Ainda não tem conta?{" "}
                    <Text style={styles.linkHighlight}>Crie uma agora</Text>
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
              activeOpacity={0.8}
            >
              <Text style={styles.backText}>← Voltar para a tela inicial</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
