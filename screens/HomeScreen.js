import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  ToastAndroid
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";

const URL = "https://music-playlist-186g.onrender.com/songs";

const HomeScreen = ({ navigation }) => {
  const [data, setData] = useState([]);
  const [originalData, setOriginalData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getAlbumCover = (title, id) =>
    `https://picsum.photos/seed/${id}/200/200`;

  const fetchSongs = () => {
    fetch(URL)
      .then(response => response.json())
      .then(json => {
        let arrayData = [];

        if (Array.isArray(json)) {
          arrayData = json;
        } else if (Array.isArray(json.songs)) {
          arrayData = json.songs;
        }

        setOriginalData(arrayData);
        setData(arrayData);
        setLoading(false);
      });
  };

  // initial load
  useEffect(() => {
    fetchSongs();
  }, []);

  // 🔹 IMPORTANT FIX: refresh when screen comes back into focus
  useFocusEffect(
    useCallback(() => {
      fetchSongs();
    }, [])
  );

  const filterData = (text = "") => {
    if (!text) {
      setData(originalData);
      return;
    }

    const filtered = originalData.filter(item =>
      item.title && item.title.toLowerCase().includes(text.toLowerCase())
    );

    setData(filtered);
  };

  const deleteSong = (id) => {
    Alert.alert(
      "Delete Song",
      "Are you sure you want to delete this song?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            fetch(`${URL}/${id}`, { method: "DELETE" }).then(() => {
              const updated = originalData.filter(item => item.id !== id);
              setOriginalData(updated);
              setData(updated);
              ToastAndroid.show(
                "Song deleted successfully",
                ToastAndroid.SHORT
              );
            });
          }
        }
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: getAlbumCover(item.title, item.id) }}
        style={styles.albumCover}
      />

      <View style={styles.songInfo}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.artist}>{item.artist}</Text>
        <Text style={styles.duration}>{item.duration} min</Text>

        <View style={{ flexDirection: "row", marginTop: 6 }}>
          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => navigation.navigate("AddEdit", { song: item })}
          >
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => deleteSong(item.id)}
          >
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#1DB954" />
        <Text style={styles.loadingText}>Loading playlist...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Music Playlist</Text>

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate("AddEdit")}
      >
        <Text style={styles.addText}>Add Song</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.search}
        placeholder="Search by song title..."
        placeholderTextColor="#B3B3B3"
        onChangeText={filterData}
      />

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
      />
    </View>
  );
};

export default HomeScreen;

// styles unchanged
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#121212",
    paddingTop: 50
  },
  centered: { justifyContent: "center", alignItems: "center" },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1DB954",
    marginBottom: 10
  },
  addBtn: {
    backgroundColor: "#1DB954",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15
  },
  addText: { color: "#000", fontWeight: "bold" },
  search: {
    backgroundColor: "#282828",
    borderRadius: 25,
    padding: 12,
    marginBottom: 15,
    color: "#FFFFFF"
  },
  card: {
    backgroundColor: "#282828",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row"
  },
  albumCover: { width: 70, height: 70, borderRadius: 8, marginRight: 15 },
  songInfo: { flex: 1 },
  title: { color: "#FFFFFF", fontWeight: "bold" },
  artist: { color: "#B3B3B3" },
  duration: { color: "#1DB954" },
  editBtn: {
    backgroundColor: "#1DB954",
    padding: 6,
    borderRadius: 6,
    marginRight: 8
  },
  editText: { color: "#000", fontSize: 12 },
  deleteBtn: {
    backgroundColor: "#B00020",
    padding: 6,
    borderRadius: 6
  },
  deleteText: { color: "#FFFFFF", fontSize: 12 },
  loadingText: { color: "#B3B3B3", marginTop: 10 }
});
