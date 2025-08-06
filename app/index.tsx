import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0ffff",
    padding: 16
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    margin: 20,
    color: "#990000"
  },
  text: {
    fontSize: 16,
    color: "#333",
    marginTop: 10
  },
  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 10,
    margin: 10,
    borderRadius: 5,
    fontSize: 16,
    width: "100%"
  },
  button: {
    marginTop: 20
  }
});

export default function Index() {
  const [corrente, setCorrente] = useState("");
  const [distancia, setDistancia] = useState("");
  const [bitola110, setBitola110] = useState(0);
  const [bitola220, setBitola220] = useState(0);

  function calcularBitola() {
    const c = parseFloat(corrente);
    const d = parseFloat(distancia);

    if (isNaN(c) || isNaN(d) || c <= 0 || d <= 0) {
      setBitola110(0);
      setBitola220(0);
      return;
    }

    const b110 = (2 * c * d) / 294.64;
    const b220 = (2 * c * d) / 510.4;

    setBitola110(b110);
    setBitola220(b220);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cálculo de Bitola</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite a corrente (A)"
        keyboardType="numeric"
        value={corrente}
        onChangeText={setCorrente}
      />
      <TextInput
        style={styles.input}
        placeholder="Digite a distância (m)"
        keyboardType="numeric"
        value={distancia}
        onChangeText={setDistancia}
      />
      <View style={styles.button}>
        <Button title="Calcular" color="#990000" onPress={calcularBitola} />
      </View>
      <Text style={styles.text}>
        Bitola para 127V: {bitola110.toFixed(2)} mm²
      </Text>
      <Text style={styles.text}>
        Bitola para 220V: {bitola220.toFixed(2)} mm²
      </Text>
    </View>
  );
}