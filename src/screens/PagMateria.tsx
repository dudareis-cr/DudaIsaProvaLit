import React, { useState } from 'react';
import { Text, View, ScrollView } from 'react-native';
import { estilos } from '../styles/Styles';

export default function PagMateria() {
  const obrasFrequentes = [
    { autor: "Machado de Assis", obra: "Memórias Póstumas de Brás Cubas", escola: "Realismo" },
    { autor: "Graciliano Ramos", obra: "Vidas Secas", escola: "Modernismo (2ª Fase)" },
    { autor: "Clarice Lispector", obra: "A Hora da Estrela", escola: "Modernismo (3ª Fase)" },
    { autor: "Carolina Maria de Jesus", obra: "Quarto de Despejo", escola: "Literatura Contemporânea" },
    { autor: "Carlos Drummond de Andrade", obra: "A Rosa do Povo", escola: "Modernismo (2ª Fase)" },
  ];
  return(
    <ScrollView style={estilos.rolagemConteudo}>
    <View style={estilos.containerTela}>
          <Text style={estilos.tituloSecao}>O que mais cai?</Text>
          
          <View style={estilos.cartao}>
            <Text style={estilos.tituloCartao}>1. Interpretação de Texto</Text>
            <Text style={estilos.textoCartao}>Capacidade de extrair o sentido principal de poemas, crônicas e fragmentos de romances sem conhecer a obra inteira.</Text>
          </View>

          <View style={estilos.cartao}>
            <Text style={estilos.tituloCartao}>2. Funções da Linguagem</Text>
            <Text style={estilos.textoCartao}>Identificar se o texto tem foco no emissor (emotiva), no receptor (apelativa), na mensagem (poética) ou no próprio código (metalinguística).</Text>
          </View>

          <View style={estilos.cartao}>
            <Text style={estilos.tituloCartao}>3. Modernismo Brasileiro</Text>
            <Text style={estilos.textoCartao}>A quebra de regras da 1ª fase, o regionalismo da 2ª fase e a introspecção psicológica da 3ª fase são temas garantidos.</Text>
          </View>
  

        <View style={estilos.separador} />

        <View style={estilos.containerTela}>
          <Text style={estilos.tituloSecao}>Autores Frequentes</Text>
          <Text style={estilos.paragrafo}>Conhecer o estilo destes autores ajuda na interpretação rápida durante a prova.</Text>
          
          {obrasFrequentes.map((item, index) => (
            <View key={index} style={estilos.itemTema}>
              <Text style={estilos.anoTema}>{item.escola}</Text>
              <Text style={estilos.textoTema}>{item.obra}</Text>
              <Text style={estilos.textoAutor}>Por: {item.autor}</Text>
            </View>
          ))}
        </View>
    </View>
    </ScrollView>
  );
}