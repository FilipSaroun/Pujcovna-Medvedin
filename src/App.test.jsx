import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';
import App from './App';

describe('Základní testy aplikace', () => {
  it('Vykreslí hlavní nadpis aplikace', () => {
    render(<App />);
    // Hledáme text NÁSTĚNKA, který je v navigaci
    const element = screen.getByText(/NÁSTĚNKA/i);
    expect(element).toBeDefined();
  });

  it('Ověří existenci sekce Sklad', () => {
    render(<App />);
    const element = screen.getByText(/SKLAD/i);
    expect(element).toBeDefined();
  });
});