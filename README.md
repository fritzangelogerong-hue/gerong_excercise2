# Quiz App

A React Native quiz application built with Expo that tests users' knowledge on programming and computer science concepts.

## Features

- **Home Screen**: Welcome screen with a "Start Quiz" button
- **Quiz Screen**: 
  - Displays one question at a time
  - Multiple choice, true/false, and checkbox question types
  - Previous and Next buttons for navigation between questions
  - Progress bar showing quiz completion
  - Answer selection validation
- **Results Screen**: 
  - Shows user's current score and percentage
  - Displays highest score achieved
  - Reviews all answers with correct/incorrect indicators
  - Option to return to home and retake the quiz

## Question Bank

The app includes 13 questions covering:
- CPU terminology
- Programming languages
- Python syntax
- Boolean data types
- Mathematical operations
- Function definitions
- Object-Oriented Programming
- Loops
- Comparison operators
- IDE terminology
- Data structures (FIFO/LIFO)
- Class definition
- Logical operators

## Project Structure

```
quiz-app/
├── src/
│   ├── data/
│   │   └── questions.js          # Quiz questions and answers
│   ├── screens/
│   │   ├── HomeScreen.js         # Home screen with start button
│   │   ├── QuizScreen.js         # Main quiz interface
│   │   └── ResultsScreen.js      # Results and review screen
│   └── navigation/
│       └── RootNavigator.js      # Navigation configuration
├── App.js                         # App entry point
├── app.json                       # Expo configuration
├── package.json                   # Dependencies
└── README.md                      # This file
```

## Installation

1. Install Node.js and npm

2. Clone or navigate to the project directory:
```bash
cd "d:\Desktop\gerong_excercise 2"
```

3. Install dependencies:
```bash
npm install
```

## Running the App

### Using Expo CLI

Start the development server:
```bash
npm start
```

Then press:
- `i` for iOS simulator
- `a` for Android emulator
- `w` for web browser

### Using Specific Platforms

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

**Web:**
```bash
npm run web
```

## How to Use

1. **Home Screen**: Press the "Start Quiz" button to begin
2. **Quiz Screen**: 
   - Read the question carefully
   - Select one or more answers (depending on question type)
   - Use "Previous" to go back to earlier questions
   - Use "Next" to proceed to the next question or finish the quiz
3. **Results Screen**: 
   - Review your score and percentage
   - Check your highest score
   - See detailed review of all answers with explanations
   - Press "Back to Home" to start a new quiz attempt

## Question Types

- **Multiple Choice**: Select one correct answer from 4 options
- **True/False**: Select between two options
- **Checkbox**: Select multiple correct answers (if applicable)

## Scoring

- Each question is worth 1 point
- Final score is calculated by comparing user answers with correct answers
- Highest score is tracked across multiple attempts
- Percentage is calculated: (Score / Total Questions) × 100

## Technologies Used

- **React Native**: Cross-platform mobile framework
- **Expo**: Managed React Native platform
- **React Navigation**: Navigation library for multi-screen apps
- **JavaScript/ES6**: Programming language

## Dependencies

- `expo`: ~50.0.0
- `expo-status-bar`: ~1.11.1
- `react`: 18.2.0
- `react-native`: 0.73.0
- `@react-navigation/native`: ^6.1.8
- `@react-navigation/native-stack`: ^6.9.13
- `react-native-screens`: ~3.27.0
- `react-native-safe-area-context`: 4.8.2

## Future Enhancements

- Persist highest score using AsyncStorage
- Add timer for quiz completion
- Include difficulty levels
- Add question categories
- Implement user profiles
- Add achievements/badges
- Provide detailed explanations for answers

## License

Open source - Free to use and modify

## Author

Quiz App Development Team
