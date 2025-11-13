import React from 'react';
import { View, Text, Image, TextInput, Button, ScrollView, StyleSheet, Alert } from 'react-native';

export default function ProfilStatique() {
  const [nom, setNom] = React.useState('Elhamss Med Mounir');
  const [message, setMessage] = React.useState('Bienvenue sur mon profil 👋');

  const handlePress = () => {
    Alert.alert('Bonjour !', `Salut ${nom} 👋`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: 'https://scontent.fcmn2-2.fna.fbcdn.net/v/t39.30808-6/581969526_122193335132352104_8685932143824994014_n.jpg?_nc_cat=1&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeEGJvfOeNn4LF8GZ1lGHwXCuq1R6TuZmrm6rVHpO5mauTuv_Is7aVdjvHXD2O07sqw0Iq-e_0FajX9XdCnsEARb&_nc_ohc=MpASz2vjX7YQ7kNvwExf-en&_nc_oc=AdlkmYebNi7yi7FRiRRUwpeFLpoLR8NoC1YyjOtR0DQIa2yh7oY6A-kd4xZkMwk1IAA&_nc_zt=23&_nc_ht=scontent.fcmn2-2.fna&_nc_gid=N0vUMRbxXn-yZLUiLxX9rQ&oh=00_Afj6ESI_4DmL7Wx1nKTVF8IOUdJDG7dlsQ3JE1UiguN8oQ&oe=691BB27D' }}
        style={styles.avatar}
      />

      <Text style={styles.title}>Carte Profil</Text>

      <Text style={styles.label}>Nom :</Text>
      <TextInput
        style={styles.input}
        value={nom}
        onChangeText={setNom}
        editable={true}
      />

      <Text style={styles.label}>Message :</Text>
      <TextInput
        style={styles.input}
        value={message}
        onChangeText={setMessage}
        editable={true}
      />

      <Button title="Afficher une alerte" onPress={handlePress} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
});
