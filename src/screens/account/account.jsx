import { useState } from "react";
import { Alert, Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import icon from "../../constants/icon.js";
import { styles } from "./account.style.js";
import Button from "../../components/button/button.jsx";
import api from "../../constants/api.js";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function Account(props) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const insets = useSafeAreaInsets();

    async function ExecuteAccount() {
        if (loading)
            return;

        if (!name.trim() || !email.trim() || !password) {
            Alert.alert("Preencha nome, e-mail e senha");
            return;
        }

        setLoading(true);

        try {
            const response = await api.post("/users/register", {
                name,
                email,
                password
            });

            if (response.data?.id_user) {
                Alert.alert("Conta criada com sucesso!", "Faça login para continuar.", [
                    { text: "OK", onPress: () => props.navigation.goBack() }
                ]);
            }

        } catch (error) {
            if (error.response?.data.error)
                Alert.alert(error.response.data.error);
            else
                Alert.alert("Ocorreu um erro. Tente novamente mais tarde");
        } finally {
            setLoading(false);
        }
    }

    return <View style={{ ...styles.container, paddingBottom: styles.container.padding + insets.bottom }}>

        <View style={styles.containerLogo}>
            <Image source={icon.logo} style={styles.logo} />
        </View>

        <View>
            <View style={styles.containerInput}>
                <TextInput placeholder="Nome" style={styles.input}
                    onChangeText={(texto) => setName(texto)} />
            </View>
            <View style={styles.containerInput}>
                <TextInput placeholder="E-mail" style={styles.input}
                    autoCapitalize="none" autoCorrect={false} keyboardType="email-address"
                    onChangeText={(texto) => setEmail(texto)} />
            </View>
            <View style={styles.containerInput}>
                <TextInput placeholder="Senha"
                    style={styles.input}
                    secureTextEntry={true}
                    autoCapitalize="none" autoCorrect={false}
                    onChangeText={(texto) => setPassword(texto)} />
            </View>
            <Button text="Criar Conta" onPress={ExecuteAccount} />
        </View>

        <View style={styles.footer}>
            <Text>Já tenho conta. </Text>
            <TouchableOpacity onPress={() => props.navigation.goBack()}>
                <Text style={styles.footerLink}>
                    Fazer login.
                </Text>
            </TouchableOpacity>
        </View>

    </View>
}

export default Account;