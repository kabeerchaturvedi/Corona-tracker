import React from 'react';
import { render } from '@testing-library/react';
import App from './App';
import { fetchData, fetchDailyData, fetchCountries } from './api';

vi.mock('./api/index');
// jsdom has no canvas, so the charts are stubbed out.
vi.mock('react-chartjs-2', () => ({ Line: () => null, Bar: () => null }));

test('shows the case cards and country list once data loads', async () => {
  fetchData.mockResolvedValue({
    confirmed: { value: 300 },
    recovered: { value: 200 },
    deaths: { value: 100 },
    lastUpdate: '2021-01-01T00:00:00.000Z',
  });
  fetchDailyData.mockResolvedValue([]);
  fetchCountries.mockResolvedValue(['India']);

  const { findByText } = render(<App />);

  expect(await findByText('Infected')).toBeInTheDocument();
  expect(await findByText('Recovered')).toBeInTheDocument();
  expect(await findByText('Deaths')).toBeInTheDocument();
  expect(await findByText('India')).toBeInTheDocument();
});
