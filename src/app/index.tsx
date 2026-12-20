import ProfileCard from "@/components/ProfileCard";
import { StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ProfileCard 
      name="Olegario"
      age={29}
      course="BSIT"
      />
      <ProfileCard 
      name="Juan"
      age={25}
      course="BSIT"
      />
      <ProfileCard 
      name="Maria"
      age={22}
      course="Computer Science"
      />
      <ProfileCard 
      name="Pedro"
      age={30}
      course="Information Technology"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#f0f0f0",
    padding:20,
  },
});