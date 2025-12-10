import React, { Component } from "react";
import { View, TouchableOpacity, FlatList, Text, StyleSheet, ScrollView } from 'react-native';
import PedidoDatabase from "../Database/PedidoDatabase";
import PedidoComponent from "../Components/PedidoComponent";

import Ionicons from 'react-native-vector-icons/Ionicons';
console.disableYellowBox = true;

export default class Listagem extends Component {

  constructor(props) {
    super(props)
    this.state = {
      lista: []

    }
    this.Listar()

  }
  Listar = () => {
    const banco = new PedidoDatabase();
    banco.Listar().then(
      pedidoCompleta => {
        this.setState({ lista: pedidoCompleta })
      }
    )
  }

  Atualizar = (pedido) => {
    const banco = new PedidoDatabase();
    banco.Concluir(pedido)
    this.Listar()
  }

  Concluir = (pedido) => {
    const banco = new PedidoDatabase();
    banco.Concluir(pedido)
    this.Listar()
  }

  Remover = (id) => {
    const banco = new PedidoDatabase();
    banco.Remover(id)
    this.Listar()
  }

  Atrasar = (pedido) => {
    const banco = new PedidoDatabase();
    banco.Atrasar(pedido)
    this.Listar()
  }



  render() {
    return (
      
      <View>
       
        <Text style={estilo.enunciado2}><Ionicons name="list" size={18} color="white" /> Lista de Pedidos: </Text>
        <TouchableOpacity  onPress={() => this.Listar()}>
          <Text style={estilo.atualizarlista}>Atualizar lista<Ionicons name="refresh" size={18}/></Text>
        </TouchableOpacity>

         
        <ScrollView style={estilo.box}>
          {
            this.state.lista.map(
              pedido => (
                <PedidoComponent
                  pedido={pedido}
                  key={pedido.id}
                  id={pedido.id}
                  nomePedido={pedido.nomePedido}
                  dataDia={pedido.dataDia}
                  hora={pedido.hora}
                  lugar={pedido.lugar}
                  valorFinal={pedido.valorFinal}
                  statusAtual={pedido.statusAtual}
                  atualizar={this.Atualizar}
                  atrasar={this.Atrasar}
                  deletar={this.Remover}
                />
              )
            )
          }
        </ScrollView>
      </View>
      
    )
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
    backgroundColor: '#00cf96',
    fontWeight: 'bold',


  },

  atualizarlista: {

    justifyContent: 'center',
    textAlign: 'center',
    alignItems: 'center',
    color: 'black',
    fontSize: 20,
    backgroundColor: '#f0ea41',
    fontWeight: 'bold',
    marginTop: 25

  },

  enunciado2: {

    justifyContent: 'center',
    textAlign: 'center',
    color: 'white',
    fontSize: 20,
    backgroundColor: '#0e80cc',
    fontWeight: 'bold',
    marginTop: 25

  },

  box: {
    marginBottom: 100,
    padding: 5,
    margin: 15,
    borderRadius: 10,

  }



})