import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { useDispatch, useSelector } from 'react-redux';
import { fetchQuiz } from '../../api';
import { RootState } from '../../store';
import { QuizItem } from '../../types';
import ChoiceQuestion from '../components/ChoiceQuestion';
import MatchingQuestion from '../components/MatchingQuestion';
import SortingQuestion from '../components/SortingQuestion';
import { clearResults, resetQuizState, setList, setResults } from './quizSlice';

const shuffle = (items: string[]) => [...items].sort(() => Math.random() - 0.5);

function getInitialList(item: QuizItem) {
  if (item.type === 'M') return shuffle(item.tasks.map((task) => task.answer));
  if (item.type === 'S') return shuffle(item.tasks.map((task) => task.question));
  return [];
}

function equalSets(left: string[], right: string[]) {
  if (left.length !== right.length) return false;
  const a = [...left].sort();
  const b = [...right].sort();
  return a.every((value, index) => value === b[index]);
}

function Quiz() {
  const dispatch = useDispatch();
  const lists = useSelector((state: RootState) => state.quiz.lists);
  const choices = useSelector((state: RootState) => state.quiz.choices);
  const results = useSelector((state: RootState) => state.quiz.results);
  const checked = useSelector((state: RootState) => state.quiz.checked);
  const [quiz, setQuiz] = React.useState<QuizItem[]>([]);
  const [error, setError] = React.useState('');

  const initializeLists = React.useCallback((items: QuizItem[]) => {
    items.forEach((item) => {
      const list = getInitialList(item);
      if (list.length > 0) dispatch(setList({ id: item.id, items: list }));
    });
  }, [dispatch]);

  React.useEffect(() => {
    fetchQuiz()
      .then((items) => {
        setQuiz(items);
        initializeLists(items);
      })
      .catch((err) => setError(err.message));
  }, [initializeLists]);

  const handleCheck = () => {
    const newResults = quiz.map((item) => {
      if (item.type === 'M') {
        const current = lists[item.id] || [];
        const correct = item.tasks.reduce((count, task, index) => count + (current[index] === task.answer ? 1 : 0), 0);
        return { id: item.id, title: item.title, correct, total: item.tasks.length };
      }

      if (item.type === 'S') {
        const current = lists[item.id] || [];
        const expected = [...item.tasks].sort((a, b) => Number(a.answer) - Number(b.answer)).map((task) => task.question);
        const correct = expected.reduce((count, value, index) => count + (current[index] === value ? 1 : 0), 0);
        return { id: item.id, title: item.title, correct, total: expected.length };
      }

      const selected = choices[item.id] || [];
      return { id: item.id, title: item.title, correct: equalSets(selected, item.correct) ? 1 : 0, total: 1 };
    });

    dispatch(setResults(newResults));
  };

  const handleRestart = () => {
    dispatch(resetQuizState());
    window.setTimeout(() => {
      initializeLists(quiz);
      dispatch(clearResults());
    }, 0);
  };

  const totalCorrect = results.reduce((sum, item) => sum + item.correct, 0);
  const totalQuestions = results.reduce((sum, item) => sum + item.total, 0);

  return (
    <Container maxWidth="lg" sx={{ mt: 3 }}>
      <Typography variant="h4" align="center" fontWeight={700} gutterBottom>
        Проверь себя
      </Typography>
      <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 3 }}>
        Тестовые задания загружаются из таблиц quiz_question, quiz_task и quiz_option. Порядок перетаскиваемых элементов и выбранные ответы хранятся в Redux, результаты тестирования в базу не сохраняются.
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>Ошибка загрузки теста: {error}</Alert>}

      {quiz.map((item, index) => (
        <Box key={item.id} component="section" sx={{ my: 2, p: 2, bgcolor: 'white', borderRadius: 2, border: '1px solid #e2e8f0' }}>
          <Typography variant="h6" gutterBottom>
            {index + 1}. {item.title}
          </Typography>
          {item.type === 'M' && <MatchingQuestion id={item.id} tasks={item.tasks} />}
          {item.type === 'S' && <SortingQuestion id={item.id} />}
          {(item.type === 'O' || item.type === 'C') && <ChoiceQuestion id={item.id} type={item.type} options={item.options} />}
        </Box>
      ))}

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, my: 3 }}>
        <Button variant="contained" onClick={handleCheck}>Проверить</Button>
        <Button variant="contained" color="secondary" onClick={handleRestart}>Начать заново</Button>
      </Box>

      {checked && (
        <Box sx={{ maxWidth: 800, mx: 'auto', mb: 3 }}>
          <Alert severity={totalCorrect === totalQuestions ? 'success' : 'info'} sx={{ mb: 2 }}>
            Результаты тестирования: {totalCorrect} из {totalQuestions} правильных соответствий/ответов.
          </Alert>
          {results.map((item, index) => (
            <Typography key={item.id} align="center">
              Задание {index + 1}. Верных ответов: {item.correct} из {item.total}.
            </Typography>
          ))}
        </Box>
      )}
    </Container>
  );
}

export default Quiz;
