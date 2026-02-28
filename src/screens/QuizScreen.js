import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { questions } from '../data/questions';

const QuizScreen = ({ navigation, route }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [highestScore, setHighestScore] = useState(0);

  useEffect(() => {
    // Load highest score from AsyncStorage or initial state
    // For now, we'll use state management
  }, []);

  const currentQuestion = questions[currentQuestionIndex];
  const isAnswered = userAnswers.hasOwnProperty(currentQuestion.id);
  const selectedAnswer = userAnswers[currentQuestion.id];

  const handleSelectAnswer = (choice) => {
    setUserAnswers({
      ...userAnswers,
      [currentQuestion.id]: choice,
    });
  };

  const handleNext = () => {
    if (!isAnswered) {
      Alert.alert('Please select an answer', 'You must select an answer before proceeding.');
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateScoreAndNavigate();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const calculateScoreAndNavigate = () => {
    let correctCount = 0;

    questions.forEach((question) => {
      const userAnswer = userAnswers[question.id];
      if (userAnswer) {
        if (Array.isArray(question.answer)) {
          // For checkbox questions
          if (JSON.stringify(userAnswer) === JSON.stringify(question.answer.sort())) {
            correctCount++;
          }
        } else {
          // For single answer questions
          if (userAnswer === question.answer) {
            correctCount++;
          }
        }
      }
    });

    const currentScore = correctCount;
    const newHighestScore = Math.max(currentScore, highestScore);

    setScore(currentScore);
    setHighestScore(newHighestScore);

    navigation.navigate('Results', {
      score: currentScore,
      totalQuestions: questions.length,
      highestScore: newHighestScore,
      userAnswers: userAnswers,
    });
  };

  const getChoiceLetters = () => {
    return Object.keys(currentQuestion.choices);
  };

  const isCheckboxQuestion = currentQuestion.type === 'checkbox';
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.questionNumber}>
          Question {currentQuestionIndex + 1} of {questions.length}
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
              },
            ]}
          />
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.question}>{currentQuestion.question}</Text>

        <View style={styles.choicesContainer}>
          {getChoiceLetters().map((letter) => (
            <TouchableOpacity
              key={letter}
              style={[
                styles.choiceButton,
                isCheckboxQuestion
                  ? selectedAnswer && selectedAnswer.includes(letter) && styles.selectedCheckbox
                  : selectedAnswer === letter && styles.selectedChoice,
              ]}
              onPress={() => {
                if (isCheckboxQuestion) {
                  const updatedAnswers = selectedAnswer ? [...selectedAnswer] : [];
                  if (updatedAnswers.includes(letter)) {
                    updatedAnswers.splice(updatedAnswers.indexOf(letter), 1);
                  } else {
                    updatedAnswers.push(letter);
                  }
                  handleSelectAnswer(updatedAnswers.length > 0 ? updatedAnswers : null);
                } else {
                  handleSelectAnswer(letter);
                }
              }}
            >
              <View style={styles.choiceContent}>
                <View
                  style={[
                    styles.checkbox,
                    isCheckboxQuestion
                      ? selectedAnswer && selectedAnswer.includes(letter) && styles.checkedBox
                      : selectedAnswer === letter && styles.radioSelected,
                  ]}
                >
                  {!isCheckboxQuestion && selectedAnswer === letter && (
                    <View style={styles.radioDot} />
                  )}
                  {isCheckboxQuestion && selectedAnswer && selectedAnswer.includes(letter) && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </View>
                <Text style={styles.choiceText}>
                  <Text style={styles.choiceLetter}>{letter}.</Text>{' '}
                  {currentQuestion.choices[letter]}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {isCheckboxQuestion && (
          <Text style={styles.hintText}>Select multiple options if applicable</Text>
        )}
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.navigationButton,
            currentQuestionIndex === 0 && styles.disabledButton,
          ]}
          onPress={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          <Text style={styles.navigationButtonText}>← Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navigationButton, styles.nextButton]}
          onPress={handleNext}
        >
          <Text style={styles.navigationButtonText}>
            {isLastQuestion ? 'Finish Quiz' : 'Next →'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 10,
    paddingBottom: 10,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  questionNumber: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '600',
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#ecf0f1',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3498db',
    borderRadius: 4,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  question: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 30,
    lineHeight: 26,
  },
  choicesContainer: {
    gap: 12,
    marginBottom: 20,
  },
  choiceButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedChoice: {
    borderColor: '#3498db',
    backgroundColor: '#e3f2fd',
  },
  selectedCheckbox: {
    borderColor: '#27ae60',
    backgroundColor: '#e8f5e9',
  },
  choiceContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#bdc3c7',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: '#3498db',
    backgroundColor: '#3498db',
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  checkedBox: {
    borderColor: '#27ae60',
    backgroundColor: '#27ae60',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  choiceText: {
    flex: 1,
    fontSize: 16,
    color: '#2c3e50',
  },
  choiceLetter: {
    fontWeight: '700',
    color: '#7f8c8d',
  },
  hintText: {
    fontSize: 13,
    color: '#27ae60',
    fontStyle: 'italic',
    marginTop: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  navigationButton: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButton: {
    backgroundColor: '#3498db',
  },
  disabledButton: {
    opacity: 0.5,
  },
  navigationButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
});

export default QuizScreen;
