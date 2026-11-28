/** @jest-environment jsdom */
import { fireEvent, render, screen } from '@testing-library/react';
import Home from './page';

describe('GetShaadiLink landing interactions', () => {
  it('switches language and invitation theme', () => {
    render(<Home />);
    const languageChip = document.querySelector('.language-row button:nth-of-type(2)') as HTMLButtonElement;
    fireEvent.click(languageChip);
    expect(languageChip).toHaveClass('active');
    fireEvent.click(screen.getByRole('button', { name: 'MIDNIGHT' }));
    expect(screen.getByRole('button', { name: 'MIDNIGHT' })).toHaveClass('active');
    expect(document.querySelector('.invite-art')).toHaveClass('invite-midnight');
  });

  it('updates both previews and moves through the builder steps', () => {
    render(<Home />);
    fireEvent.change(screen.getByLabelText("Partner one's name"), { target: { value: 'Test Bride' } });
    fireEvent.change(screen.getByLabelText("Partner two's name"), { target: { value: 'Test Groom' } });
    expect(document.querySelector('.live-preview-copy')?.textContent).toContain('Test Bride');
    expect(document.querySelector('.live-preview-copy')?.textContent).toContain('Test Groom');

    fireEvent.click(screen.getByRole('button', { name: /TIMELINE/ }));
    fireEvent.change(screen.getByLabelText('Celebration name'), { target: { value: 'Mehendi' } });
    expect(screen.getByText('Mehendi')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /LOVE STORY/ }));
    fireEvent.change(screen.getByLabelText('A little about your story'), { target: { value: 'We met at college.' } });
    expect(screen.getByLabelText('A little about your story')).toHaveValue('We met at college.');
  });
});
