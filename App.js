import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default () => {
  const [altura, setAltura] = useState(0);
  const [peso, setPeso] = useState(0);
  const [resultImc, setResultImc] = useState(0);
  const [statusImc, setStatusImc] = useState(' ');
  const [exibir, setExibir] = useState(false);

  const Calcular = () => {
    if (altura == 0 || peso == 0 || !altura || !peso) {
      alert('Insira os dados corretamente.');
      return; };

    const alturaM = altura / 100;
    setResultImc(peso / (alturaM * alturaM));
    setExibir(true);

    if (resultImc > 30) {
      setStatusImc('Obesidade');
    } else if (resultImc > 25) {
      setStatusImc('sobrepeso');
    } else if (resultImc > 18.5) {
      setStatusImc('Peso normal');
    } else if (resultImc < 18.5) {
      setStatusImc('Abaixo do peso');
    }
  };

  const Limpar = () => {
    if (exibir == false) {
      alert('Os dados já estão limpo');
    }
    setAltura(0);
    setPeso(0);
    setResultImc(0);
    setStatusImc(' ');
    setExibir(false);
  };

  useEffect(() => {
    if (resultImc > 30) {
      setStatusImc('Obesidade');
    } else if (resultImc > 25) {
      setStatusImc('sobrepeso');
    } else if (resultImc > 18.5) {
      setStatusImc('Peso normal');
    } else if (resultImc < 18.5) {
      setStatusImc('Abaixo do peso');
    }
  }, [Calcular]);

  return (
    <ScrollView style={style.app}>
      <View style={style.header}>
        <Text style={style.title}>IMC Calculator</Text>
        <Text style={style.subtitle}>Saiba o seu imc com essa calculadora</Text>
      </View>
      <View style={style.divInput}>
        <Text style={style.textInput}>Peso(kg): </Text>
        <TextInput
          
          placeholder="Digite sua peso"
          placeholderTextColor="#777"
          style={style.inputs}
          value={peso ? peso.toString() : null}
          onChangeText={(e) => setPeso(parseFloat(e))}
        />

        <Text style={style.textInput}>Altura(cm): </Text>
        <TextInput
          placeholder="Digite seu altura"
          placeholderTextColor="#777"
          style={style.inputs}
          value={altura ? altura.toString() : null}
          onChangeText={(e) => setAltura(parseFloat(e))}
        />
      </View>
      <View style={style.buttons}>
        <TouchableOpacity style={style.btn}>
          <Text
            style={{ textAlign: 'center', fontWeight: '700', color: 'white' }}
            onPress={Calcular}>
            Obter IMC
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={style.btn}>
          <Text
            style={{ textAlign: 'center', fontWeight: '700', color: 'white' }}
            onPress={Limpar}>
            Limpar
          </Text>
        </TouchableOpacity>
      </View>
      {exibir ? (
        <ImageBackground>
          <View style={style.resultIMC}>
            <Text style={{ fontWeight: '700', fontSize: 15, color: '#777' }}>
              Seu Imc:
            </Text>
            <Text style={style.textResultIMC}>{resultImc.toFixed(1)}</Text>
          </View>

          <View style={style.resultStatus}>
            <Text style={style.textStatus}>Status:</Text>
            <Text style={style.subTextStatus}>{statusImc}</Text>
          </View>
        </ImageBackground>
      ) : (
        <ImageBackground
          style={style.imcTableImage}
          source={require('./assets/imc_tabela.png')}></ImageBackground>
      )}
      ;<Text style={style.mensagem}>Cuidar da Saúde nunca é demais! =)</Text>
    </ScrollView>
  );
};

const style = StyleSheet.create({
  app: {
    backgroundColor: '#333',
  },
  header: {
    paddingTop: 60,
    padding: 10,
    backgroundColor: '#4F46E5',
    borderBottomEndRadius: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 700,
    textAlign: 'center',
    color: 'white',
    textDecorationLine: 'underline',
    marginBottom: 5,
  },
  subtitle: {
    textAlign: 'center',
    color: 'white',
    paddingBottom: 20,
  },
  divInput: {
    margin: 20,
    marginTop: 30,
    gap: 10,
  },
  textInput: {
    color: 'white',
    fontWeight: 500,
    marginLeft: 5,
    fontSize: 17,
  },
  inputs: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#888',
    color: '#ccc',
  },
  buttons: {
    flexDirection: 'row',
    marginHorizontal: 30,
    marginVertical: 20,
    gap: 10,
  },
  btn: {
    backgroundColor: '#4F46E5',
    padding: 15,

    flex: 1,
    borderRadius: 20,
  },
  resultIMC: {
    backgroundColor: 'white',
    padding: 25,
    marginHorizontal: 30,
    marginVertical: 10,
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#6366F1',
    fontSize: 18,
    fontWeight: 700,
    color: '#777',
  },
  textResultIMC: {
    fontWeight: '700',
    fontSize: 20,
    color: '#777',
  },
  resultStatus: {
    backgroundColor: '#DBEAFE',
    marginHorizontal: 35,
    marginVertical: 20,
    padding: 13,
    borderRadius: 10,
  },
  textStatus: {
    fontSize: 15,
    color: '#1E3A8A',
    fontWeight: '600',
    marginLeft: 10,
    textDecorationLine: 'underline',
  },
  subTextStatus: {
    fontWeight: '700',
    marginHorizontal: 10,
    color: '#1E3A8A',
    marginTop: 8,
    fontSize: 18,
  },
  imcTableImage: {
    width: 320,
    height: 220,
    marginHorizontal: 'auto',
    margin: 20,
    borderRadius: 10,
    overflow: 'hidden',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#777',
  },
  mensagem: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 17,
    textDecorationLine: 'underline',
    marginBottom: 15
  },
});
