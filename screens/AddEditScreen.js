import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid
} from "react-native";

const URL = "https://music-playlist-186g.onrender.com/songs";

const AddEditScreen = ({ route, navigation }) => {
  const song = route.params?.song;

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [duration, setDuration] = useState("");

  useEffect(() => {
    if (song) {
      setTitle(song.title);
      setArtist(song.artist);
      setDuration(song.duration);
    }
  }, [song]);

  const saveSong = () => {
    if (!title || !artist || !duration) {
      alert("Please fill all fields!");
      return;
    }

    const item = { title, artist, duration };

    if (song) {
      fetch(`${URL}/${song.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item)
      }).then(() => {
        ToastAndroid.show("Song updated successfully", ToastAndroid.SHORT);
        navigation.goBack();
      });
    } else {
      fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item)
      }).then(() => {
        ToastAndroid.show("Song added successfully", ToastAndroid.SHORT);
        navigation.goBack();
      });
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Song title"
        placeholderTextColor="#B3B3B3"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Artist"
        placeholderTextColor="#B3B3B3"
        value={artist}
        onChangeText={setArtist}
      />
      <TextInput
        style={styles.input}
        placeholder="Duration"
        placeholderTextColor="#B3B3B3"
        value={duration}
        onChangeText={setDuration}
      />

      <TouchableOpacity style={styles.addBtn} onPress={saveSong}>
        <Text style={styles.addText}>
          {song ? "Update Song" : "Add Song"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddEditScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#121212",
    paddingTop: 50
  },
  input: {
    backgroundColor: "#282828",
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    color: "#FFFFFF"
  },
  addBtn: {
    backgroundColor: "#1DB954",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10
  },
  addText: {
    color: "#000",
    fontWeight: "bold"
  }
});
