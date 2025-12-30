import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet
} from "react-native";
import axios from "axios";

export default function TasksScreen() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Récupération des tâches depuis l'API
  const fetchTasks = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/todos"
      );
      setTasks(response.data);
    } catch (error) {
      console.log("Erreur lors du chargement des tâches :", error);
    } finally {
      setLoading(false);
    }
  };

  // Chargement au montage du composant
  useEffect(() => {
    fetchTasks();
  }, []);

  // Affichage d'une tâche
  const renderItem = ({ item }) => (
    <View style={styles.task}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={item.completed ? styles.done : styles.notDone}>
        {item.completed ? "Terminée" : "Non terminée"}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Liste des tâches</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center"
  },
  task: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc"
  },
  title: {
    fontSize: 16
  },
  done: {
    color: "green",
    marginTop: 5
  },
  notDone: {
    color: "red",
    marginTop: 5
  }
});
