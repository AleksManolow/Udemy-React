function StartScreeen({numQuestions}) {
  return (
    <div className="start">
      <h2>Welecome to The React Quez!</h2>
      <h3>{numQuestions} questions to test your React mastery</h3>
      <button className="btn btn-ui">Let's start</button>
    </div>
  );
}

export default StartScreeen;
