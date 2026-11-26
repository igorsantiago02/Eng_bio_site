import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../src/App';
import { navItems } from '../src/data/content';

function abrir(caminho: string) {
  return render(
    <MemoryRouter initialEntries={[caminho]}>
      <App />
    </MemoryRouter>,
  );
}

const naoEncontrada = 'O conteúdo solicitado não foi localizado.';

describe('rotas', () => {
  it.each(navItems)('o item "$label" do menu abre uma página real ($path)', ({ path }) => {
    abrir(path);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.queryByText(naoEncontrada)).not.toBeInTheDocument();
  });

  it('endereço inexistente mostra a página 404 com link para o início', () => {
    abrir('/pagina-que-nao-existe');
    expect(screen.getByRole('heading', { level: 1, name: naoEncontrada })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/');
  });

  it('cada página tem um único título principal (h1)', () => {
    for (const { path } of navItems) {
      const { unmount } = abrir(path);
      expect(screen.getAllByRole('heading', { level: 1 }), path).toHaveLength(1);
      unmount();
    }
  });
});

describe('menu', () => {
  it('marca como ativo o item da página atual', () => {
    abrir('/pesquisa');
    const menu = screen.getByRole('navigation');
    expect(within(menu).getByRole('link', { name: 'Pesquisa' })).toHaveClass('nav-link-active');
    expect(within(menu).getByRole('link', { name: 'Pessoas' })).not.toHaveClass('nav-link-active');
  });

  it('botão do celular abre e fecha o menu, atualizando o rótulo acessível', async () => {
    const user = userEvent.setup();
    abrir('/');
    const botao = screen.getByRole('button', { name: 'Abrir menu' });
    expect(botao).toHaveAttribute('aria-expanded', 'false');

    await user.click(botao);
    expect(botao).toHaveAttribute('aria-expanded', 'true');
    expect(botao).toHaveAccessibleName('Fechar menu');
    expect(screen.getByRole('navigation')).toHaveClass('primary-nav-open');

    await user.click(botao);
    expect(botao).toHaveAttribute('aria-expanded', 'false');
  });

  it('escolher uma página no menu fecha o menu e navega', async () => {
    const user = userEvent.setup();
    abrir('/');
    await user.click(screen.getByRole('button', { name: 'Abrir menu' }));
    await user.click(within(screen.getByRole('navigation')).getByRole('link', { name: 'Contato' }));

    expect(screen.getByRole('navigation')).not.toHaveClass('primary-nav-open');
    expect(screen.getByRole('heading', { level: 1, name: /Coordenação, departamento e localização/ })).toBeInTheDocument();
  });
});
