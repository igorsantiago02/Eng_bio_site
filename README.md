# Engenharia Biomédica UFRN — Redesign Profissional

[![Testes](https://github.com/igorsantiago02/Eng_bio_site/actions/workflows/testes.yml/badge.svg)](https://github.com/igorsantiago02/Eng_bio_site/actions/workflows/testes.yml)

Proposta de recriação institucional do site de Engenharia Biomédica da UFRN, desenvolvida em React + Vite + TypeScript.

## O que foi corrigido

- nova arquitetura da informação, orientada por tarefas e públicos
- homepage com proposta de valor clara
- navegação mais simples e responsiva
- central de graduação com calendário, documentos, estágio e TCC
- área de pesquisa com laboratórios e frentes acadêmicas
- diretório de pessoas com papéis institucionais bem definidos
- área editorial para informativos, oportunidades e comunicados
- hierarquia visual mais consistente
- melhor contraste, espaçamento, leitura e responsividade

## Como rodar

```bash
npm install
npm run dev
```

## Como gerar build

```bash
npm run build
npm run preview
```

## Testes

```bash
npm test            # roda todos os testes uma vez
npm run test:watch  # roda de novo a cada alteração
```

Testes de componente com **Vitest** e **Testing Library**, rodando a cada envio ao GitHub (GitHub Actions), seguidos do build de produção:

- **Grade curricular:** troca de período, uma disciplina aberta por vez, texto padrão para disciplinas sem resumo e versão compacta.
- **Pessoas:** cada filtro mostra só a sua equipe, "Todos" restaura a lista e os links externos abrem em nova aba com `rel="noreferrer"`.
- **Navegação:** todo item do menu leva a uma página real com um único `h1`, endereço inexistente cai na página 404, o item atual fica marcado e o menu do celular abre, fecha e se fecha ao navegar.

Os testes encontraram um problema de acessibilidade: os filtros de Pessoas estavam marcados como abas (`tablist`), mas os botões não diziam qual estava selecionado, então leitores de tela não tinham como saber. Os botões agora usam `role="tab"` e `aria-selected`.

## Observações

- Este projeto é uma recriação profissional baseada em informações públicas indexadas do curso e do SIGAA.
- O conteúdo foi reorganizado para demonstrar uma proposta de UX, conteúdo e interface mais clara, sem depender do site original para funcionar.
- Alguns links externos apontam para páginas públicas já existentes do ecossistema oficial da UFRN.
