import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Trophy, Brain } from 'lucide-react';
import { quizQuestions } from '../data/quizData';

const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResult(false);
    setQuizCompleted(false);
  };

  const calculateScore = () => {
    return selectedAnswers.reduce((score, answer, index) => {
      return score + (answer === quizQuestions[index].correctAnswer ? 1 : 0);
    }, 0);
  };

  const getScoreMessage = (score: number) => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage >= 80) return "¡Excelente! Eres un experto en e-waste";
    if (percentage >= 60) return "¡Bien! Tienes buenos conocimientos";
    if (percentage >= 40) return "Regular. Te recomendamos repasar el contenido";
    return "Necesitas aprender más sobre e-waste";
  };

  const getScoreColor = (score: number) => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage >= 80) return "text-emerald-600";
    if (percentage >= 60) return "text-blue-600";
    if (percentage >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  if (quizCompleted) {
    const score = calculateScore();
    const percentage = Math.round((score / quizQuestions.length) * 100);

    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="mb-6">
              <Trophy className={`h-16 w-16 mx-auto mb-4 ${getScoreColor(score)}`} />
              <h1 className="text-3xl font-bold text-gray-800 mb-2">¡Quiz Completado!</h1>
              <p className={`text-xl font-semibold ${getScoreColor(score)}`}>
                {getScoreMessage(score)}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <div className="text-4xl font-bold text-gray-800 mb-2">
                {score}/{quizQuestions.length}
              </div>
              <div className="text-2xl font-semibold text-gray-600">
                {percentage}% Correcto
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {quizQuestions.map((question, index) => {
                const isCorrect = selectedAnswers[index] === question.correctAnswer;
                return (
                  <div key={index} className="text-left">
                    <div className="flex items-center mb-2">
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-emerald-500 mr-2" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500 mr-2" />
                      )}
                      <span className="font-medium text-gray-800">
                        Pregunta {index + 1}: {isCorrect ? 'Correcta' : 'Incorrecta'}
                      </span>
                    </div>
                    {!isCorrect && (
                      <p className="text-sm text-gray-600 ml-7">
                        {question.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleRestart}
                className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors inline-flex items-center justify-center"
              >
                <RotateCcw className="h-5 w-5 mr-2" />
                Repetir Quiz
              </button>
              <a
                href="/que-es-ewaste"
                className="border border-emerald-600 text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-600 hover:text-white transition-colors"
              >
                Seguir Aprendiendo
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Brain className="h-8 w-8 text-emerald-600 mr-2" />
              <h1 className="text-3xl font-bold text-gray-800">Quiz Interactivo</h1>
            </div>
            <p className="text-gray-600">
              Pon a prueba tus conocimientos sobre residuos electrónicos
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">
                Pregunta {currentQuestion + 1} de {quizQuestions.length}
              </span>
              <span className="text-sm text-gray-600">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswers[currentQuestion] === index;
                const isCorrect = index === question.correctAnswer;
                
                let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-all ";
                
                if (!showResult) {
                  buttonClass += "border-gray-200 hover:border-emerald-300 hover:bg-emerald-50";
                } else {
                  if (isSelected && isCorrect) {
                    buttonClass += "border-emerald-500 bg-emerald-100 text-emerald-800";
                  } else if (isSelected && !isCorrect) {
                    buttonClass += "border-red-500 bg-red-100 text-red-800";
                  } else if (!isSelected && isCorrect) {
                    buttonClass += "border-emerald-500 bg-emerald-100 text-emerald-800";
                  } else {
                    buttonClass += "border-gray-200 bg-gray-50 text-gray-500";
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={buttonClass}
                    disabled={showResult}
                  >
                    <div className="flex items-center">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 border-current flex items-center justify-center mr-3">
                        <span className="font-bold">{String.fromCharCode(65 + index)}</span>
                      </div>
                      <span>{option}</span>
                      {showResult && isSelected && (
                        <div className="ml-auto">
                          {isCorrect ? (
                            <CheckCircle className="h-6 w-6 text-emerald-500" />
                          ) : (
                            <XCircle className="h-6 w-6 text-red-500" />
                          )}
                        </div>
                      )}
                      {showResult && !isSelected && isCorrect && (
                        <div className="ml-auto">
                          <CheckCircle className="h-6 w-6 text-emerald-500" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {showResult && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-bold text-blue-800 mb-2">Explicación:</h3>
                <p className="text-blue-700">{question.explanation}</p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              {showResult && selectedAnswers[currentQuestion] === question.correctAnswer && (
                <span className="text-emerald-600 font-medium">¡Respuesta correcta! +1 punto</span>
              )}
              {showResult && selectedAnswers[currentQuestion] !== question.correctAnswer && (
                <span className="text-red-600 font-medium">Respuesta incorrecta</span>
              )}
            </div>
            
            {showResult && (
              <button
                onClick={handleNext}
                className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
              >
                {currentQuestion === quizQuestions.length - 1 ? 'Ver Resultados' : 'Siguiente'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;