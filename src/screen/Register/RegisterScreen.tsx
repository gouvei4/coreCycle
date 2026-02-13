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
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../../firebaseConfig";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { styles } from "./style";

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nome || !email || !senha || !confirmarSenha) {
      Alert.alert("Ops", "Preencha todos os campos.");
      return;
    }

    if (senha.length < 6) {
      Alert.alert("Ops", "A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert("Ops", "As senhas não coincidem.");
      return;
    }

    try {
      setLoading(true);

      const cred = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        senha
      );

      await updateProfile(cred.user, { displayName: nome });

      await setDoc(doc(db, "users", cred.user.uid), {
        nome,
        email: email.trim(),
        createdAt: serverTimestamp(),
        pontos: 0,
        nivel: 1,
      });

      console.log("Usuário criado com sucesso!");
      navigation.replace("Home");
    } catch (error: any) {
      console.log(error);
      let msg = "Não foi possível criar sua conta.";
      if (error.code === "auth/email-already-in-use") {
        msg = "Este e-mail já está em uso.";
      }
      if (error.code === "auth/invalid-email") {
        msg = "E-mail inválido.";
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

            {/* Card de cadastro */}
            <View style={styles.card}>
              <Text style={styles.title}>Criar conta 💜</Text>
              <Text style={styles.subtitle}>
                Vamos criar um espaço seguro pra você acompanhar seu cuidado
                diário.
              </Text>

              <View style={styles.form}>
                <Text style={styles.label}>Nome</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Seu nome"
                  placeholderTextColor="#6B7280"
                  value={nome}
                  onChangeText={setNome}
                  autoCapitalize="words"
                />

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
                <TextInput
                  style={styles.input}
                  placeholder="Crie uma senha"
                  placeholderTextColor="#6B7280"
                  secureTextEntry={true}
                  value={senha}
                  onChangeText={setSenha}
                />
                <Text style={styles.helperText}>
                  Mínimo de 6 caracteres. Nada de perfeição, só um começo. ✨
                </Text>

                <Text style={styles.label}>Confirmar senha</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Repita a senha"
                  placeholderTextColor="#6B7280"
                  secureTextEntry={true}
                  value={confirmarSenha}
                  onChangeText={setConfirmarSenha}
                />

                <TouchableOpacity
                  style={[styles.button, loading && { opacity: 0.6 }]}
                  onPress={handleRegister}
                  disabled={loading}
                  activeOpacity={0.8}
                >
                  <Text style={styles.buttonText}>
                    {loading ? "Criando conta..." : "Criar conta"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => navigation.navigate("Login")}
                  activeOpacity={0.8}
                >
                  <Text style={styles.linkText}>
                    Já tem conta?{" "}
                    <Text style={styles.linkHighlight}>Fazer login</Text>
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Voltar */}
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

