import React from "react";
import { View, Text, Image, Button, Linking, StyleSheet, ScrollView, Dimensions } from "react-native";

const { width } = Dimensions.get("window"); 

export default function App() {
  const student = {
    name: "Jeisson David Cantillo Narvaez",
    bio: "Soy director de banda marcial, bailarín y estudiante dedicado. Me apasiona la música porque me permite transmitir emociones y trabajar en equipo, combinando disciplina con creatividad. Además, disfruto del baile como una forma de expresión artística y cultural. Como estudiante aplicado, siempre busco aprender cosas nuevas y superar retos, con el objetivo de crecer personal y profesionalmente.",
    photo: require("./assets/placeholder.png"),
    songs: [
      { title: "Dread Mar I - Así Fue", url: "https://youtu.be/csx53ZqoQqI?list=RDcsx53ZqoQqI" },
      { title: "Una Cita Remix - Alkilados", url: "https://youtu.be/kbn4lB07gm0?list=RDkbn4lB07gm0" },
    ],
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={student.photo} style={styles.photo} />
      <Text style={styles.title}>{student.name}</Text>
      <Text style={styles.bio}>{student.bio}</Text>

      {student.songs.map((song, index) => (
        <View key={index} style={styles.buttonContainer}>
          <Button
            title={`Escuchar ${song.title}`}
            onPress={() => Linking.openURL(song.url)}
          />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  photo: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  bio: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    maxWidth: width * 0.9,
  },
  buttonContainer: {
    marginVertical: 5,
    width: width * 0.6, 
  },
});
