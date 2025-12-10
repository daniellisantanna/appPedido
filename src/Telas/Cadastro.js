import React, {Component} from 'react';
import {  Alert,  View,  Text,  Button,  TouchableOpacity,  TextInput,  StyleSheet,} from 'react-native';
import moment from 'moment';
import PedidoDatabase from '../Database/PedidoDatabase';
import Pedido from '../Models/Pedido';
import {TextInputMask} from 'react-native-masked-text';


export default class Cadastro extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nomePedido: '',
      dataDia: '',
      hora: '',
      lugar: '',
      valorFinal: '',
      statusAtual: '',
    };

    this.Listar();
  }

  Listar = () => {
    const banco = new PedidoDatabase();
    banco.Listar().then(pedidoCompleta => {
      this.setState({lista: pedidoCompleta});
    });
  };

  Cadastrar = (
    nomePedido,
    dataDia,
    hora,
    lugar,
    valorFinal,
    statusAtual,
  ) => {
    const pedidoNovo = new Pedido(
      nomePedido,
      dataDia,
      hora,
      lugar,
      valorFinal,
      statusAtual,
    );
    const banco = new PedidoDatabase();
    banco.Inserir(pedidoNovo);
    this.Limpar();
  };

  onSalvar = () => {
    this.Cadastrar(
      this.state.nomePedido,
      this.state.dataDia,
      this.state.hora,
      this.state.lugar,
      this.state.valorFinal,
      this.statusAtual,
    );
  };

  Limpar = () => {
    this.setState({nomePedido: ''});
    this.setState({dataDia: ''});
    this.setState({hora: ''});
    this.setState({lugar: ''});
    this.setState({valorFinal: ''});
  };

  
    validaHora = valorDigitado => {
    if (valorDigitado.length < 5) {
      return;
    }

    const horario = valorDigitado.split(':');
    const isValidHora = horario[0] > 23;
    const isValidMinutos = horario[1] > 59;

    console.log(isValidHora);
    console.log(isValidMinutos);

    if (isValidHora || isValidMinutos) {
      Alert.alert('Erro', 'Informe um horário existente');
      this.setState({hora: ''});
      return;

    } else {
      this.setState({hora: valorDigitado});
      return;
      
  }
  };


  validaDia = valorDigitado => {
    if (valorDigitado.length < 10) {
      return;
    }

    const today = moment().add(-1,'day');
    const americanDate = valorDigitado.replace(/[/]/g, '-').split('-');
    const final = `${americanDate[2]}-${americanDate[1]}-${americanDate[0]}`;
    const isValidDate = today.valueOf() < moment(final).valueOf();

    if (isValidDate) {
      this.setState({dataDia: valorDigitado});
      return;
    }
    Alert.alert('Erro', 'Informe uma data existente');
    this.setState({dataDia: ''});
    return;
  };

  render() {
    return (
      <View>
        <Text style={estilo.enunciado}>Cadastrar Pedido:</Text>
        <View style={estilo.box}>
        
        <TextInput
          value={this.state.nomePedido}
          onChangeText={valorDigitado => {
            this.setState({nomePedido: valorDigitado});
          }}
          placeholder="Nome do Pedido"
          style={estilo.entradasDeDados}
        />

        {/* dataDia */}
        <TextInputMask
          type={'datetime'}
          options={{
            format: 'DD/MM/YYYY',
          }}
          value={this.state.dataDia}
          onChangeText={valorDigitado => {
            this.validaDia(valorDigitado);
          }}
          placeholder="Data"
          style={estilo.entradasDeDados}
        />

        {/* hora */}
        <TextInputMask
          type={'datetime'}
          options={{
            format: 'HH:mm',
          }}
          value={this.state.hora}
          onChangeText={valorDigitado => {
            this.validaHora(valorDigitado);
          }}
          placeholder="Hora"
          style={estilo.entradasDeDados}
        />
        <TextInput
          value={this.state.lugar}
          onChangeText={valorDigitado => {
            this.setState({lugar: valorDigitado});
          }}
          placeholder="Onde:"
          style={estilo.entradasDeDados}
        />


        {/* valorFinal*/}
        <TextInputMask
          type={'money'}
          value={this.state.valorFinal}
          onChangeText={valorDigitado => {
            this.setState({
              valorFinal: valorDigitado,
            });
          }}
          placeholder="R$00,00"
          style={estilo.entradasDeDados}
        />
        </View>
        
        <View style={estilo.areaBotao}>
          <TouchableOpacity
            onPress={() =>
              this.Limpar(
                this.state.nomePedido,
                this.state.dataDia,
                this.state.hora,
                this.state.lugar,
                this.state.valorFinal,
                this.statusAtual,
              )
            }>
            <Text style={estilo.botao2}> Cancelar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            // disabled
            onPress={() =>
              this.Cadastrar(
                this.state.nomePedido,
                this.state.dataDia,
                this.state.hora,
                this.state.lugar,
                this.state.valorFinal,
                this.statusAtual,
              )
            }>
            <Text style={estilo.botao1}> Salvar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}
const estilo = StyleSheet.create({
  entradasDeDados: {
    borderBottomColor: 'black',
    borderWidth: 1,
    margin: 3,
    borderRadius: 10,
  },

  enunciado: {
    justifyContent: 'center',
    textAlign: 'center',
    color: 'white',
    fontSize: 20,
    backgroundColor: '#0e80cc',
    fontWeight: 'bold',
  },

  botao1: {
    width: 100,
    backgroundColor: '#0e80cc',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    borderRadius: 55,
    padding: 10,
    margin: 10,
    width: 150,
    height: 40,
    color: 'white',
  },

  botao2: {
    width: 100,
    backgroundColor: '#db021c',
    alignItems: 'center',
    textAlign: 'center',
    justifyContent: 'center',
    borderRadius: 55,
    padding: 10,
    margin: 10,
    width: 150,
    height: 40,
    color: 'white',
  },

  areaBotao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    padding: 3,
    margin: 5,
    borderRadius: 10,
  }
});