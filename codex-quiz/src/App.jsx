import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Question from "./components/Question";
import UserForm from "./components/UserForm";
import Results from "./components/Results";

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [element, setElement] = useState("");
  const [artwork, setArtwork] = useState(null);

  const questions = [
    {
      question: "What's your favorite color?",
      options: ["Red 🔴", "Blue 🔵", "Green 🟢", "Yellow 🟡"],
    },
    {
      question: "What's your favorite hobby?",
      options: ["Reading 📚", "Swimming 🏊", "Hiking 🥾", "Gaming 🎮"],
    },
    {
      question: "What's your favorite animal?",
      options: ["Lion 🦁", "Dolphin 🐬", "Elephant 🐘", "Eagle 🦅"],
    },
  ];

  const elements = {
    "Red 🔴": "Fire",
    "Blue 🔵": "Water",
    "Green 🟢": "Earth",
    "Yellow 🟡": "Air",
    "Reading 📚": "Air",
    "Swimming 🏊": "Water",
    "Hiking 🥾": "Earth",
    "Gaming 🎮": "Fire",
    "Lion 🦁": "Fire",
    "Dolphin 🐬": "Water",
    "Elephant 🐘": "Earth",
    "Eagle 🦅": "Air",
  };

  const keywords = {
    Fire: "fire",
    Water: "water",
    Earth: "earth",
    Air: "air",
  };

  function handleAnswer(answer) {
    setAnswers((prev) => [...prev, answer]);
    setCurrentQuestionIndex((prev) => prev + 1);
  }

  useEffect(() => {
    if (currentQuestionIndex === questions.length) {
      const result = determineElement(answers);
      setElement(result);
      fetchArtworkForElement(result);
    }
  }, [currentQuestionIndex]);

  function determineElement(answers) {
    const counts = {};
    answers.forEach((answer) => {
      const element = elements[answer];
      counts[element] = (counts[element] || 0) + 1;
    });
    return Object.keys(counts).reduce((a, b) =>
      counts[a] > counts[b] ? a : b
    );
  }

  function fetchArtworkForElement(element) {
    setArtwork({
      title: `Artwork for ${element}`,
      primaryImage: `https://example.com/artworks/${keywords[element]}.jpg`,
      artistDisplayName: "Anonymous Artist",
      objectDate: "2023",
    });
  }

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<UserForm />} />
        <Route
          path="/quiz"
          element={
            currentQuestionIndex < questions.length ? (
              <Question
                question={questions[currentQuestionIndex].question}
                options={questions[currentQuestionIndex].options}
                onAnswer={handleAnswer}
              />
            ) : (
              <Results element={element} artwork={artwork} />
            )
          }
        />
      </Routes>
    </>
  );
}

export default App;
