import { useMemo, useState } from 'react';

import './App.css';

import { InterviewQuestion } from './components/InterviewQuestion';
import { AnalysisResult } from './components/AnalysisResult';
import { SessionSummary } from './components/SessionSummary';

import {
  analyzeAnswer,
  generateFollowUp
} from './services/analysisService';

import { getQuestions } from './services/questionService';

import type {
  AnalysisResult as AnalysisResultModel
} from './models/analysis';

import type {
  QuestionCategory,
  QuestionLevel
} from './models/question';


const DEFAULT_CATEGORY: QuestionCategory = 'General';
const DEFAULT_LEVEL: QuestionLevel = 'Senior';


function App() {

  const [category, setCategory] =
    useState<QuestionCategory>(DEFAULT_CATEGORY);

  const [level, setLevel] =
    useState<QuestionLevel>(DEFAULT_LEVEL);


  const [questionIndex, setQuestionIndex] =
    useState(0);

  const [answer, setAnswer] =
    useState('');


  const [result, setResult] =
    useState<AnalysisResultModel | null>(null);

  const [sessionResults, setSessionResults] =
    useState<AnalysisResultModel[]>([]);


  const [answeredQuestions, setAnsweredQuestions] =
    useState<number[]>([]);

  const [followUpCount, setFollowUpCount] =
    useState(0);


  const [displayQuestion, setDisplayQuestion] =
    useState<string | null>(null);

  const [followUpQuestion, setFollowUpQuestion] =
    useState<string | null>(null);


  const [loading, setLoading] =
    useState(false);

  const [followUpLoading, setFollowUpLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);


  /*
   * Get questions matching the
   * selected category and level.
   */
  const availableQuestions = useMemo(
    () => getQuestions(category, level),
    [category, level]
  );


  /*
   * Current main interview question.
   */
  const question =
    availableQuestions[questionIndex] ?? null;


  /*
   * Session completion.
   *
   * All main questions must have been answered.
   */
  const sessionComplete =
    availableQuestions.length > 0 &&
    availableQuestions.every(
      question =>
        answeredQuestions.includes(question.id)
    );


  /*
   * Change category.
   */
  function handleCategoryChange(
    value: QuestionCategory
  ) {

    setCategory(value);

    resetInterviewState();
  }


  /*
   * Change difficulty level.
   */
  function handleLevelChange(
    value: QuestionLevel
  ) {

    setLevel(value);

    resetInterviewState();
  }


  /*
   * Reset the current interview state.
   *
   * Category and level are intentionally preserved.
   */
  function resetInterviewState() {

    setQuestionIndex(0);

    setAnswer('');

    setResult(null);

    setSessionResults([]);

    setAnsweredQuestions([]);

    setFollowUpCount(0);

    setDisplayQuestion(null);

    setFollowUpQuestion(null);

    setLoading(false);

    setFollowUpLoading(false);

    setError(null);
  }


  /*
   * Start a completely new session.
   */
  function handleRestart() {

    resetInterviewState();
  }


  /*
   * Analyze the current main interview answer.
   */
  async function handleAnalyze() {

    if (!question || !answer.trim()) {
      return;
    }


    setLoading(true);

    setError(null);

    setResult(null);


    try {

      const analysis =
        await analyzeAnswer({
          question: question.text,
          answer
        });


      /*
       * Display the result for the current question.
       */
      setResult(analysis);


      /*
       * Store exactly one result per main question.
       *
       * If the question was already answered,
       * replace the previous result instead of
       * adding a duplicate.
       */
      setSessionResults(current => {

        const existingIndex =
          current.findIndex(
            (_, index) =>
              availableQuestions[index]?.id === question.id
          );


        if (existingIndex !== -1) {

          const updated = [...current];

          updated[existingIndex] = analysis;

          return updated;
        }


        return [
          ...current,
          analysis
        ];
      });


      /*
       * Mark the main question as answered.
       */
      setAnsweredQuestions(current => {

        if (current.includes(question.id)) {
          return current;
        }

        return [
          ...current,
          question.id
        ];
      });


    } catch (err) {

      console.error(err);

      setError(
        'Unable to analyze your answer.'
      );

    } finally {

      setLoading(false);
    }
  }


  /*
   * Generate a contextual follow-up question.
   */
  async function handleFollowUp() {

    if (
      !question ||
      !answer.trim() ||
      !result
    ) {
      return;
    }


    setFollowUpLoading(true);

    setError(null);


    try {

      const feedback = [
        `Grammar: ${result.grammar}/10`,
        `Vocabulary: ${result.vocabulary}/10`,
        `Naturalness: ${result.naturalness}/10`,
        `Technical clarity: ${result.technicalClarity}/10`,
        `Strengths: ${result.strengths.join(', ')}`,
        `Improvements: ${result.improvements.join(', ')}`
      ].join('\n');


      const response =
        await generateFollowUp({
          question: question.text,
          answer,
          feedback,
          level
        });


      /*
       * Follow-up is displayed as the current question.
       */
      setFollowUpQuestion(
        response.question
      );

      setDisplayQuestion(
        response.question
      );


      /*
       * Clear the previous answer and result.
       *
       * The main question remains the same.
       */
      setAnswer('');

      setResult(null);


      setFollowUpCount(
        current => current + 1
      );


    } catch (err) {

      console.error(err);

      setError(
        'Unable to generate follow-up question.'
      );

    } finally {

      setFollowUpLoading(false);
    }
  }


  /*
   * Move to the next unanswered main question.
   */
  function handleNextQuestion() {

    if (
      availableQuestions.length === 0
    ) {
      return;
    }


    const nextQuestionIndex =
      availableQuestions.findIndex(
        question =>
          !answeredQuestions.includes(
            question.id
          )
      );


    if (nextQuestionIndex === -1) {
      return;
    }


    setQuestionIndex(
      nextQuestionIndex
    );


    setDisplayQuestion(null);

    setFollowUpQuestion(null);

    setAnswer('');

    setResult(null);

    setError(null);
  }


  return (

    <main>

      {/* Header */}

      <header className="header">

        <div>

          <h1>
            English Engineer
          </h1>

          <p>
            Technical English for Software Engineers
          </p>

        </div>

      </header>


      {/* Main content */}

      <div className="content">


        {/* Filters */}

        <section className="filters">

          <label>

            <span>
              Category
            </span>

            <select
              value={category}
              onChange={event =>
                handleCategoryChange(
                  event.target.value as QuestionCategory
                )
              }
              disabled={sessionComplete}
            >

              <option value="General">
                General
              </option>

              <option value="Architecture">
                Architecture
              </option>

              <option value="CSharp">
                C# / .NET
              </option>

              <option value="Cloud">
                Cloud
              </option>

              <option value="DevOps">
                DevOps
              </option>

              <option value="SystemDesign">
                System Design
              </option>

              <option value="Behavioral">
                Behavioral
              </option>

            </select>

          </label>


          <label>

            <span>
              Level
            </span>

            <select
              value={level}
              onChange={event =>
                handleLevelChange(
                  event.target.value as QuestionLevel
                )
              }
              disabled={sessionComplete}
            >

              <option value="Junior">
                Junior
              </option>

              <option value="Mid">
                Mid
              </option>

              <option value="Senior">
                Senior
              </option>

              <option value="Staff">
                Staff
              </option>

            </select>

          </label>

        </section>


        {/* Progress */}

        {!sessionComplete && (

          <div className="question-meta">

            <span>
              {category}
            </span>

            <span>
              {level}
            </span>

            <span>
              Question {questionIndex + 1}
              {' '}
              of
              {' '}
              {availableQuestions.length}
            </span>

            <span>
              {answeredQuestions.length}
              {' '}
              answered
            </span>

          </div>

        )}


        {/* =====================================================
            INTERVIEW
            ===================================================== */}

        {!sessionComplete && (

          <>

            {/* Question */}

            {question && (

              <InterviewQuestion
                question={
                  displayQuestion ??
                  question.text
                }
              />

            )}


            {/* Answer */}

            <section className="answer-section">

              <div className="section-label">
                YOUR ANSWER
              </div>


              <textarea
                value={answer}
                onChange={event =>
                  setAnswer(
                    event.target.value
                  )
                }
                placeholder="Write your answer in English..."
                disabled={
                  loading ||
                  followUpLoading
                }
              />


              {/* Actions */}

              <div className="actions">


                {/* Analyze */}

                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={
                    !question ||
                    !answer.trim() ||
                    loading ||
                    followUpLoading
                  }
                >

                  {loading
                    ? 'Analyzing...'
                    : 'Analyze my answer'}

                </button>


                {/* Next question */}

                {!sessionComplete && (

                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    disabled={
                      availableQuestions.length < 2 ||
                      loading ||
                      followUpLoading ||
                      !result
                    }
                  >

                    Next Question

                  </button>

                )}

              </div>


              {/* Error */}

              {error && (

                <div className="error">
                  {error}
                </div>

              )}

            </section>


            {/* Current analysis */}

            {result && (

              <AnalysisResult
                result={result}
              />

            )}


            {/* Follow-up */}

            {result && !followUpQuestion && (

              <button
                type="button"
                onClick={handleFollowUp}
                disabled={
                  followUpLoading
                }
              >

                {followUpLoading
                  ? 'Thinking...'
                  : 'Ask Follow-up Question'}

              </button>

            )}

          </>

        )}


        {/* =====================================================
            SESSION SUMMARY
            ===================================================== */}

        {sessionComplete && (

          <SessionSummary
            results={sessionResults}
            questionCount={
              availableQuestions.length
            }
            followUpCount={
              followUpCount
            }
            onRestart={
              handleRestart
            }
          />

        )}

      </div>

    </main>
  );
}


export default App;