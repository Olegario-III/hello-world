import { Image, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image 
      source={{
        uri: "https://reactnative.dev/img/tiny_logo.png"
      }}
      style={styles.image}
      />
      <Text style={styles.title}>
        My fisrt App!
      </Text>
      <Text style={styles.subtitle}>
        Future Mobile Developer.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#dfb80d",
    padding:24,
  },

  image: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 16,
    marginTop: 10,
  },
});