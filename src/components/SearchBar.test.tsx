import { fireEvent, render, screen } from '@testing-library/react';
import { SearchBar } from './SearchBar';

it('submits the entered city', () => {
  const onSearch = vi.fn();
  render(<SearchBar onSearch={onSearch} />);

  fireEvent.change(screen.getByRole('textbox'), {
    target: { value: 'Minsk' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  expect(onSearch).toHaveBeenCalledWith({
    city: 'Minsk',
    units: 'metric',
  });
});

it('trims whitespace from the submitted city', () => {
  const onSearch = vi.fn();
  render(<SearchBar onSearch={onSearch} />);

  fireEvent.change(screen.getByRole('textbox'), {
    target: { value: ' Minsk ' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  expect(onSearch).toHaveBeenCalledWith({
    city: 'Minsk',
    units: 'metric',
  });
});

it('submits the selected imperial units', () => {
  const onSearch = vi.fn();
  render(<SearchBar onSearch={onSearch} />);

  fireEvent.click(screen.getByRole('checkbox'));
  fireEvent.change(screen.getByRole('textbox'), {
    target: { value: 'Minsk' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  expect(onSearch).toHaveBeenCalledWith({
    city: 'Minsk',
    units: 'imperial',
  });
});

it('clears the city input after submitting', () => {
  const onSearch = vi.fn();
  render(<SearchBar onSearch={onSearch} />);

  const input = screen.getByRole('textbox');
  fireEvent.change(input, { target: { value: 'Minsk' } });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  expect(input).toHaveValue('');
});

it('disables Search when the city input is empty', () => {
  render(<SearchBar onSearch={vi.fn()} />);

  expect(screen.getByRole('button', { name: /search/i })).toBeDisabled();
});
