import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Welcome } from './Welcome';

describe('Welcome component', () => {
  it('deve renderizar o nome informado', () => {
    render(<Welcome name="Rafael" />);

    expect(screen.getByText('Bem-vindo, Rafael!')).toBeInTheDocument();
  });
});