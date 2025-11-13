import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Image, Alert, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const QuizQuestion = ({ question }) => (
    <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{question}</Text>
    </View>
);

const QuizApp = () => {
    const [answer1, setAnswer1] = useState('');
    const [answer2, setAnswer2] = useState('');
    const [answer3, setAnswer3] = useState('');
    const [answer4, setAnswer4] = useState('');

    const correct1 = 'Baikal Seal';
    const correct2 = 'Ringed Seal';
    const correct3 = 'Harbor Seal';
    const correct4 = 'Leopard Seal';

    const handleSubmit = () => {
        let score = 0;
        if (answer1 === correct1) score++;
        if (answer2 === correct2) score++;
        if (answer3 === correct3) score++;
        if (answer4 === correct4) score++;

        let message = '';
        if (score === 4) message = 'You got all 4 questions right! Excellent job!';
        else if (score === 3) message = 'You got 3 questions right. Almost there!';
        else if (score === 2) message = 'You got 2 questions right. Keep practicing!';
        else if (score === 1) message = 'You got 1 question right. Do more research!';
        else message = 'You got 0 right. Try harder next time!';

        Alert.alert('Quiz Result', message);
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <FontAwesome name="paw" size={28} color="#1E90FF" style={styles.icon} />
                <Text style={styles.headerText}>Seals Quiz</Text>
            </View>

            {/* Question 1 */}
            <QuizQuestion question="What seal species is this?" />
            <Image
                source={{ uri: 'https://static.inaturalist.org/photos/266164378/large.jpeg' }}
                style={styles.image}
            />
            <Picker
                selectedValue={answer1}
                onValueChange={setAnswer1}
                style={styles.picker}
            >
                <Picker.Item label="Select an answer..." value="" />
                <Picker.Item label="Baikal Seal" value="Baikal Seal" />
                <Picker.Item label="Ringed Seal" value="Ringed Seal" />
                <Picker.Item label="Harbor Seal" value="Harbor Seal" />
                <Picker.Item label="Leopard Seal" value="Leopard Seal" />
            </Picker>

            {/* Question 2 */}
            <QuizQuestion question="What seal species is this?" />
            <Image
                source={{ uri: 'https://preview.redd.it/yo-chan-is-friend-shaped-v0-lj1jsovt8tzb1.jpg?auto=webp&s=4b5615ff0c9526b53620f9b2d0ec8e970364088f' }}
                style={styles.image}
            />
            <Picker
                selectedValue={answer2}
                onValueChange={setAnswer2}
                style={styles.picker}
            >
                <Picker.Item label="Select an answer..." value="" />
                <Picker.Item label="Baikal Seal" value="Baikal Seal" />
                <Picker.Item label="Ringed Seal" value="Ringed Seal" />
                <Picker.Item label="Harbor Seal" value="Harbor Seal" />
                <Picker.Item label="Leopard Seal" value="Leopard Seal" />
            </Picker>

            {/* Question 3 */}
            <QuizQuestion question="What seal species is this?" />
            <Image
                source={{ uri: 'https://www.simplybirding.com/wp-content/uploads/2025/10/Harbor-Seal.jpg' }}
                style={styles.image}
            />
            <Picker
                selectedValue={answer3}
                onValueChange={setAnswer3}
                style={styles.picker}
            >
                <Picker.Item label="Select an answer..." value="" />
                <Picker.Item label="Baikal Seal" value="Baikal Seal" />
                <Picker.Item label="Ringed Seal" value="Ringed Seal" />
                <Picker.Item label="Harbor Seal" value="Harbor Seal" />
                <Picker.Item label="Leopard Seal" value="Leopard Seal" />
            </Picker>

            {/* Question 4 */}
            <QuizQuestion question="What seal species is this?" />
            <Image
                source={{ uri: 'https://www.voyagers.travel/_ipx/w_2400&f_webp&q_85/google/travel-web-app-1.appspot.com/flamelink/media/Leopard%20Seal%20-%20Canva%20-%20Gerald%20%20Corsi.jpg%3Falt=media' }}
                style={styles.image}
            />
            <Picker
                selectedValue={answer4}
                onValueChange={setAnswer4}
                style={styles.picker}
            >
                <Picker.Item label="Select an answer..." value="" />
                <Picker.Item label="Baikal Seal" value="Baikal Seal" />
                <Picker.Item label="Ringed Seal" value="Ringed Seal" />
                <Picker.Item label="Harbor Seal" value="Harbor Seal" />
                <Picker.Item label="Leopard Seal" value="Leopard Seal" />
            </Picker>

            {/* Submit Button */}
            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                <Text style={styles.buttonText}>SUBMIT ANSWERS</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 50,
        paddingBottom: 30,
        alignItems: 'center',
        backgroundColor: '#f4f3f0',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 25,
    },
    icon: {
        marginRight: 10,
    },
    headerText: {
        fontFamily: 'monospace',
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1E90FF',
    },
    questionContainer: {
        marginVertical: 10,
    },
    questionText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        textAlign: 'center',
        marginBottom: 8,
    },
    image: {
        width: 320,
        height: 200,
        borderRadius: 15,
        marginVertical: 10,
        resizeMode: 'cover',
    },
    picker: {
        width: 300,
        backgroundColor: '#E8F0FE',
        borderRadius: 10,
        marginBottom: 20,
        color: '#005aae',
    },
    button: {
        backgroundColor: '#04cd75',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 10,
        marginTop: 15,
        marginBottom: 40,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 3,
    },
    buttonText: {
        fontSize: 20,
        color: '#fff',
        fontWeight: '700',
    },
});

export default QuizApp;
