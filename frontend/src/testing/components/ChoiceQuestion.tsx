import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { Option } from '../../types';
import { setChoice } from '../features/quizSlice';

type ChoiceQuestionProps = {
  id: number;
  type: 'O' | 'C';
  options: Option[];
};

function ChoiceQuestion({ id, type, options }: ChoiceQuestionProps) {
  const dispatch = useDispatch();
  const selected = useSelector((state: RootState) => state.quiz.choices[id]) || [];

  if (type === 'O') {
    return (
      <FormControl>
        <RadioGroup value={selected[0] || ''} onChange={(event) => dispatch(setChoice({ id, values: [event.target.value] }))}>
          {options.map((option) => (
            <FormControlLabel key={option.value} value={option.value} control={<Radio />} label={option.label} />
          ))}
        </RadioGroup>
      </FormControl>
    );
  }

  const handleCheckbox = (value: string, checked: boolean) => {
    const next = checked ? [...selected, value] : selected.filter((item) => item !== value);
    dispatch(setChoice({ id, values: next }));
  };

  return (
    <FormControl>
      {options.map((option) => (
        <FormControlLabel
          key={option.value}
          control={<Checkbox checked={selected.includes(option.value)} onChange={(event) => handleCheckbox(option.value, event.target.checked)} />}
          label={option.label}
        />
      ))}
    </FormControl>
  );
}

export default ChoiceQuestion;
