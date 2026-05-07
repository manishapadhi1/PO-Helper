import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App.jsx';

describe('PO Helper UI', () => {
  afterEach(() => cleanup());
  it('renders wireframe tabs and expands insights', async () => {
    render(<App />);
    expect(await screen.findByText('PO Helper')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Insights' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Insights' }));
    expect(await screen.findByText('Tracked insights')).toBeInTheDocument();
    expect(screen.getByText('INS-1')).toBeInTheDocument();
  });

  it('generates a Jira draft from the JIRA tab', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'JIRA' }));
    await userEvent.click(screen.getByRole('button', { name: /submit/i }));
    expect(await screen.findByText(/Definition of done/)).toBeInTheDocument();
  });
});
