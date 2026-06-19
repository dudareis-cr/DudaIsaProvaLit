import React from 'react';
import { Text, View, ScrollView } from 'react-native';
import { estilos } from '../styles/Styles';

export default function PagHome() {
  return(
    <ScrollView style={estilos.rolagemConteudo}>    
        <View style={estilos.containerTela}>
            <View style={estilos.secaoDestaque}>
                <Text style={estilos.tituloDestaque}>Gabarite Linguagens!</Text>
                <Text style={estilos.subtituloDestaque}>Entenda como a Literatura é cobrada na prova do ENEM.</Text>
            </View>
              
            <Text style={estilos.paragrafo}>'O ENEM não possui uma lista de livros obrigatórios. O foco principal da prova é a interpretação de textos, o reconhecimento de escolas literárias e a relação das obras com seus contextos históricos e sociais.
            </Text>
    
            <View style={estilos.containerEstatisticas}>
                <View style={estilos.caixaEstatistica}>
                    <Text style={estilos.numeroEstatistica}>45</Text>
                    <Text style={estilos.rotuloEstatistica}>Questões</Text>
                </View>
            <View style={estilos.caixaEstatistica}>
                <Text style={estilos.numeroEstatistica}>Top 1</Text>
                <Text style={estilos.rotuloEstatistica}>Modernismo</Text>
            </View>
        </View>
        </View>
    </ScrollView>
  );
}

