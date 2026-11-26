import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { CurriculumExplorer } from '../src/components/CurriculumExplorer';
import { curriculumReferencePeriods } from '../src/data/content';
import type { CurriculumPeriod } from '../src/types';

const periodos: CurriculumPeriod[] = [
  {
    period: '1º período',
    shortLabel: '1º',
    group: 'Básico',
    workload: '120 h',
    items: [
      { code: 'ECT1101', name: 'Cálculo I', hours: '60 h', summary: 'Limites e derivadas.' },
      { code: 'ECT1102', name: 'Química', hours: '60 h' },
    ],
  },
  {
    period: '2º período',
    shortLabel: '2º',
    group: 'Transição',
    workload: '60 h',
    note: 'Observação do 2º período',
    items: [{ code: 'ECT2201', name: 'Física II', hours: '60 h', summary: 'Ondas e termodinâmica.' }],
  },
];

describe('CurriculumExplorer', () => {
  it('abre no primeiro período com a primeira disciplina expandida', () => {
    render(<CurriculumExplorer periods={periodos} />);

    expect(screen.getByRole('tab', { name: '1º' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: '2º' })).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByText('2 disciplina(s) - 120 h')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cálculo I/ })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Limites e derivadas.')).toBeInTheDocument();
  });

  it('troca de período e expande a primeira disciplina dele', async () => {
    const user = userEvent.setup();
    render(<CurriculumExplorer periods={periodos} />);

    await user.click(screen.getByRole('tab', { name: '2º' }));

    expect(screen.getByRole('tab', { name: '2º' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('1 disciplina(s) - 60 h')).toBeInTheDocument();
    expect(screen.queryByText('Cálculo I')).not.toBeInTheDocument();
    expect(screen.getByText('Ondas e termodinâmica.')).toBeInTheDocument();
    expect(screen.getByText('Observação do 2º período')).toBeInTheDocument();
  });

  it('abre uma disciplina por vez e fecha ao clicar de novo', async () => {
    const user = userEvent.setup();
    render(<CurriculumExplorer periods={periodos} />);
    const calculo = screen.getByRole('button', { name: /Cálculo I/ });
    const quimica = screen.getByRole('button', { name: /Química/ });

    await user.click(quimica);
    expect(quimica).toHaveAttribute('aria-expanded', 'true');
    expect(calculo).toHaveAttribute('aria-expanded', 'false');
    // disciplina sem resumo próprio mostra o texto padrão
    expect(screen.getByText(/Componente curricular exibido na matriz interna/)).toBeInTheDocument();

    await user.click(quimica);
    expect(quimica).toHaveAttribute('aria-expanded', 'false');
  });

  it('na versão compacta não mostra a observação do período', async () => {
    const user = userEvent.setup();
    render(<CurriculumExplorer periods={periodos} compact />);
    await user.click(screen.getByRole('tab', { name: '2º' }));
    expect(screen.queryByText('Observação do 2º período')).not.toBeInTheDocument();
  });

  it('mostra todos os períodos reais da matriz curricular', () => {
    render(<CurriculumExplorer periods={curriculumReferencePeriods} />);
    const abas = within(screen.getByRole('tablist', { name: 'Selecionar período' })).getAllByRole('tab');
    expect(abas).toHaveLength(curriculumReferencePeriods.length);
  });
});
