import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { people, peopleFilters } from '../src/data/content';
import { PeoplePage } from '../src/pages/PeoplePage';

const nomesNaTela = () =>
  screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent).filter((n) => people.some((p) => p.name === n));

describe('PeoplePage', () => {
  it('começa mostrando todas as pessoas', () => {
    render(<PeoplePage />);
    expect(screen.getByRole('tab', { name: 'Todos' })).toHaveAttribute('aria-selected', 'true');
    expect(nomesNaTela()).toHaveLength(people.length);
  });

  it.each(peopleFilters.filter((f) => f !== 'Todos'))('o filtro "%s" mostra só essa equipe', async (equipe) => {
    const user = userEvent.setup();
    render(<PeoplePage />);

    await user.click(screen.getByRole('tab', { name: equipe }));

    const esperado = people.filter((p) => p.team === equipe).map((p) => p.name);
    expect(screen.getByRole('tab', { name: equipe })).toHaveAttribute('aria-selected', 'true');
    expect(nomesNaTela()).toEqual(esperado);
  });

  it('voltar para "Todos" mostra a equipe inteira de novo', async () => {
    const user = userEvent.setup();
    render(<PeoplePage />);
    await user.click(screen.getByRole('tab', { name: 'Docentes' }));
    await user.click(screen.getByRole('tab', { name: 'Todos' }));
    expect(nomesNaTela()).toHaveLength(people.length);
  });

  it('links das páginas públicas abrem em nova aba com segurança', () => {
    render(<PeoplePage />);
    const links = screen.getAllByRole('link', { name: 'Abrir página pública' });
    expect(links.length).toBe(people.filter((p) => p.href).length);
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link.getAttribute('rel')).toContain('noreferrer');
    }
  });

  it('todo filtro tem pelo menos uma pessoa (nenhum filtro vazio)', () => {
    for (const equipe of peopleFilters.filter((f) => f !== 'Todos')) {
      expect(people.some((p) => p.team === equipe), equipe).toBe(true);
    }
    render(<PeoplePage />);
    expect(within(screen.getByRole('tablist', { name: 'Filtrar pessoas por equipe' })).getAllByRole('tab')).toHaveLength(
      peopleFilters.length,
    );
  });
});
