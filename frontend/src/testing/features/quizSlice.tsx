import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ResultItem = {
  id: number;
  title: string;
  correct: number;
  total: number;
};

type QuizState = {
  lists: Record<number, string[]>;
  choices: Record<number, string[]>;
  results: ResultItem[];
  checked: boolean;
};

const initialState: QuizState = {
  lists: {},
  choices: {},
  results: [],
  checked: false,
};

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    setList: (state, action: PayloadAction<{ id: number; items: string[] }>) => {
      state.lists[action.payload.id] = action.payload.items;
    },
    setChoice: (state, action: PayloadAction<{ id: number; values: string[] }>) => {
      state.choices[action.payload.id] = action.payload.values;
    },
    setResults: (state, action: PayloadAction<ResultItem[]>) => {
      state.results = action.payload;
      state.checked = true;
    },
    clearResults: (state) => {
      state.results = [];
      state.checked = false;
    },
    resetQuizState: (state) => {
      state.lists = {};
      state.choices = {};
      state.results = [];
      state.checked = false;
    },
  },
});

export const { setList, setChoice, setResults, clearResults, resetQuizState } = quizSlice.actions;
export default quizSlice.reducer;
