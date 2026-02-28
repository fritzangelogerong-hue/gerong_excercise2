import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { questions } from '../data/questions';

const ResultsScreen = ({ navigation, route }) => {
  const { score, totalQuestions, highestScore, userAnswers } = route.params;
  const percentage = Math.round((score / totalQuestions) * 100);

  const handleRetakeQuiz = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  const getScoreMessage = () => {
    if (percentage === 100) {
      return '🎉 Perfect Score! Outstanding Performance!';
    } else if (percentage >= 80) {
      return '👏 Excellent! Great job!';
    } else if (percentage >= 60) {
      return '✓ Good! You passed!';
    } else if (percentage >= 40) {
      return 'Keep practicing! You can do better.';
    } else {
      return 'Try again! Review the material and attempt once more.';
    }
  };

  const getScoreColor = () => {
    if (percentage >= 80) {
      return '#27ae60';
    } else if (percentage >= 60) {
      return '#f39c12';
    } else {
      return '#e74c3c';
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.scoreSection}>
          <Text style={styles.resultTitle}>Quiz Completed!</Text>

          <View style={[styles.scoreBox, { borderColor: getScoreColor() }]}>
            <Text style={[styles.scorePercentage, { color: getScoreColor() }]}>
              {percentage}%
            </Text>
            <Text style={styles.scoreText}>
              {score} out of {totalQuestions} correct
            </Text>
          </View>

          <Text style={styles.scoreMessage}>{getScoreMessage()}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Current Attempt</Text>
            <Text style={styles.statValue}>{score}/{totalQuestions}</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Highest Score</Text>
            <Text style={styles.statValue}>{highestScore}/{totalQuestions}</Text>
          </View>
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.detailsTitle}>Review Your Answers</Text>

          {questions.map((question, index) => {
            const userAnswer = userAnswers[question.id];
            const isCorrect = Array.isArray(question.answer)
              ? JSON.stringify(userAnswer) === JSON.stringify(question.answer.sort())
              : userAnswer === question.answer;

            return (
              <View key={question.id} style={styles.answerReview}>
                <View style={styles.answerHeader}>
                  <Text style={styles.answerNumber}>Q{index + 1}</Text>
                  <View
                    style={[
                      styles.resultIndicator,
                      { backgroundColor: isCorrect ? '#27ae60' : '#e74c3c' },
                    ]}
                  >
                    <Text style={styles.resultIndicatorText}>
                      {isCorrect ? '✓' : '✗'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.answerQuestion}>{question.question}</Text>
                <Text style={styles.answerText}>
                  Your answer:{' '}
                  <Text style={{ fontWeight: '700', color: isCorrect ? '#27ae60' : '#e74c3c' }}>
                    {userAnswer
                      ? Array.isArray(userAnswer)
                        ? userAnswer.join(', ')
                        : userAnswer
                      : 'Not answered'}
                  </Text>
                </Text>
                {!isCorrect && (
                  <Text style={styles.correctAnswer}>
                    Correct answer: <Text style={{ fontWeight: '700' }}>{
                      Array.isArray(question.answer)
                        ? question.answer.join(', ')
                        : question.answer
                    }</Text>
                  </Text>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.retakeButton}
          onPress={handleRetakeQuiz}
        >
          <Text style={styles.retakeButtonText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },
  scoreSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 20,
  },
  scoreBox: {
    borderWidth: 3,
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 40,
    alignItems: 'center',
    backgroundColor: '#fff',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  scorePercentage: {
    fontSize: 56,
    fontWeight: '700',
    marginBottom: 10,
  },
  scoreText: {
    fontSize: 16,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  scoreMessage: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 20,
  },
  statsSection: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statLabel: {
    fontSize: 13,
    color: '#7f8c8d',
    marginBottom: 8,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#3498db',
  },
  detailsSection: {
    marginTop: 10,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 15,
  },
  answerReview: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  answerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  answerNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: '#7f8c8d',
  },
  resultIndicator: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultIndicatorText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  answerQuestion: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '600',
    marginBottom: 10,
    lineHeight: 20,
  },
  answerText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  correctAnswer: {
    fontSize: 13,
    color: '#27ae60',
    marginTop: 5,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  retakeButton: {
    backgroundColor: '#3498db',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  retakeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default ResultsScreen;
