# 🍿 usePopcorn

A React application for searching movies, viewing detailed movie information, rating movies, and managing a personal watched movies list, built as part of **The Ultimate React Course** by Jonas Schmedtmann.

## Screenshots

### Main Interface
![Main Interface](https://github.com/user-attachments/assets/a22f81d9-3fa6-4995-9c67-1faee69d6160)

### Movie Details and Rating
![Movie Details and Rating](https://github.com/user-attachments/assets/ccc8bd7c-c5c0-4a3f-bc62-60f3389b8e4f)

### Watched Movies List
![Watched Movies List](https://github.com/user-attachments/assets/a1958fa5-3472-420a-b314-346b27c01307)

## Features

- Search for movies using the OMDb API
- Display movie details, including IMDb rating, release year, runtime, genre, and plot
- Rate movies using a reusable star rating component
- Add movies to a personal watched movies list
- Remove movies from the watched list
- Display watched movies statistics
- Calculate average IMDb ratings, user ratings, and movie runtime
- Persist watched movies using Local Storage
- Handle loading states and API errors
- Support keyboard shortcuts and automatic input focus

## Technologies Used

- React
- JavaScript (ES6+)
- JSX
- CSS
- OMDb API
- Local Storage

## What I Learned

- Managing state with the `useState` hook
- Handling side effects with the `useEffect` hook
- Fetching data from external APIs
- Working with asynchronous JavaScript and `async/await`
- Handling loading and error states
- Understanding effect dependencies and cleanup functions
- Cancelling API requests using `AbortController`
- Accessing DOM elements with the `useRef` hook
- Creating and using reusable Custom Hooks
- Persisting state using Local Storage
- Working with lazy state initialization
- Handling keyboard events
- Component composition and reusability
- Using the `children` prop
- Creating a reusable star rating component
- Working with derived state
- Understanding component lifecycle and React rendering

## Getting Started

Install dependencies:

```bash
npm install
```

Run the application:

```bash
npm start
```

## Course Reference

[The Ultimate React Course – Jonas Schmedtmann](https://www.udemy.com/course/the-ultimate-react-course/)