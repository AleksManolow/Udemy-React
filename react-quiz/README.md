# ⚛️ The React Quiz

An interactive React quiz application designed to test users' knowledge of React through multiple-choice questions, built as part of **The Ultimate React Course** by Jonas Schmedtmann.

## Screenshots

### Welcome Screen
![Welcome Screen](https://github.com/user-attachments/assets/2ca62246-8bfb-44a9-864c-3a488d232641)

### Quiz in Progress
![Quiz in Progress](https://github.com/user-attachments/assets/f6dc9f10-3e31-4ce9-bdfa-325f1a9c1bb0)

### Answer Feedback
![Answer Feedback](https://github.com/user-attachments/assets/3f57d7d2-4619-4936-8b96-b790365cf186)

### Final Results
![Final Results](https://github.com/user-attachments/assets/2eeff9bd-c999-4f8a-8810-966e585a074a)

## Features

- Display multiple-choice questions about React
- Fetch quiz questions from a local JSON server
- Provide immediate feedback for correct and incorrect answers
- Track the current question and quiz progress
- Calculate points based on correct answers
- Display a countdown timer
- Automatically finish the quiz when time runs out
- Display the final score and completion percentage
- Track the highest score
- Restart the quiz
- Handle loading and error states

## Technologies Used

- React
- JavaScript (ES6+)
- JSX
- CSS
- JSON Server

## What I Learned

- Managing complex state with the `useReducer` hook
- Understanding the differences between `useState` and `useReducer`
- Creating reducer functions
- Dispatching actions and working with action payloads
- Managing multiple related state variables
- Updating state immutably
- Handling application state transitions
- Fetching data using the `useEffect` hook
- Handling loading and error states
- Implementing countdown timers using `setInterval()`
- Cleaning up side effects
- Working with derived state
- Conditional rendering based on application status
- Passing the `dispatch` function through props
- Separating state management logic from UI components
- Building reusable React components

## API

The application uses **JSON Server** to simulate a REST API and retrieve quiz questions from a local JSON file.

### Base URL

```text
http://localhost:8000
```

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/questions` | Retrieve all quiz questions |

The quiz questions are stored in:

```text
data/questions.json
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the JSON Server

Start the local mock REST API:

```bash
npm run server
```

The API will be available at:

```text
http://localhost:8000/questions
```

### 3. Start the React Application

Open a separate terminal and run:

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

**Note:** Both the React application and the JSON Server must be running simultaneously for the quiz to work properly.

## Course Reference

[The Ultimate React Course – Jonas Schmedtmann](https://www.udemy.com/course/the-ultimate-react-course/)