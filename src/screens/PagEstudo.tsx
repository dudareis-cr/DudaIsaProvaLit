import { Text, View, ScrollView,  TouchableOpacity, TextInput } from 'react-native';
import { estilos } from '../styles/Styles';
import React, { useState } from 'react';

export default function PagEstudo() {
     const [anotacoes, setAnotacoes] = useState('');

  return(
    <ScrollView>
      <View style={estilos.containerTela}>
        <Text style={estilos.tituloSecao}>Anotações de Estudo</Text>
        <Text style={estilos.paragrafo}>Use este espaço para registrar resumos de livros ou características de escolas literárias.</Text>
          
        <TextInput
            style={estilos.areaTexto}
            multiline={true}
            numberOfLines={10}
            placeholder="Digite suas anotações aqui..."
            value={anotacoes}
            onChangeText={setAnotacoes}
            textAlignVertical="top"
        />
          
          <Text style={estilos.contagemCaracteres}>Caracteres: {anotacoes.length}</Text>

          <TouchableOpacity 
            style={[estilos.botaoAcao, { backgroundColor: '#8B5CF6', marginBottom: 40 }]} 
            onPress={() => alert('Anotação salva com sucesso!')} >
            <Text style={estilos.textoBotaoAcao}>Salvar Fichamento</Text>
          </TouchableOpacity>
      </View>
    </ScrollView>
  );
}