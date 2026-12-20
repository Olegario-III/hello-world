import { StyleSheet, Text, View } from "react-native";

type ProfileCardProps = {
    name: string;
    age: number;
    course: string;
};

export default function ProfileCard({
    name,
    age,
    course,
}: ProfileCardProps) {
    return (
        <View style={styles.card}>
            <Text style={styles.name}>{name}</Text>
            <Text>Age: {age}</Text>
            <Text>Course: {course}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#ffffff",
        padding: 20,
        marginBottom: 12,
        borderRadius: 10,
        width: "100%",
    },

    name: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 8,
    },
});