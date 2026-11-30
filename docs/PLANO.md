# Plano de implementação do correDev

Referência visual: as 9 telas `TP-*.dc.html` em `corre-dev-mocks/` (pasta local, fora do Git).
Atualizado em 30/11/2026, depois da criação do projeto em Angular 22.

## 1. Estado atual

| Item | Situação |
|---|---|
| Angular | 22.3.0, sem SSR, sem `zone.js` nas dependências |
| TypeScript | 6.0.3 |
| Node | 22.23.3 |
| Testes | Vitest 5.1.2 com jsdom |
| Formatação | Prettier já configurado |
| Estilo | CSS (`styles.css`, `app.css`) |
| Lint | ainda não há |
| `npm audit` | 0 vulnerabilidades |
| Git | `main` no GitHub, repositório público |

`build` e `test` passaram no projeto gerado (2 testes).

Falta no projeto gerado:

- trocar `lang="en"` por `lang="pt-BR"` no `index.html`;
- substituir a tela padrão do `app.html` e ajustar o teste em `app.spec.ts`.

## 2. Bibliotecas

### Instalar

| Pacote | Para quê | Entra em |
|---|---|---|
| `angular-eslint`, `eslint`, `typescript-eslint` | padrão de código (desenvolvimento) | `tooling` |
| `@angular/cdk` | `Dialog` (foco preso, `Esc`, posição das janelas), `a11y`, `BreakpointObserver` no menu mobile | `design-system` |
| `@fontsource/geist` e `@fontsource/geist-mono` | fontes servidas pelo próprio app | `design-system` |

Instalar o `@angular/cdk` na mesma linha do Angular (22.x) e conferir a compatibilidade das demais
no momento da instalação.

### Angular Material: não usar

Os mocks têm um visual próprio de terminal (bordas, fonte mono, checkboxes, botões, calendário).
Com Material, boa parte do trabalho seria sobrescrever o tema. O CDK entrega o comportamento difícil
sem impor visual, e o resto é HTML nativo com CSS.

### Já vem no Angular 22

- **Signals** para estado, com serviços por módulo.
- **Signal Forms** para os formulários.
- **Angular Aria** (`@angular/aria`, pacote separado): instalar só se as abas dos dias na Rotina
  precisarem de navegação por teclado.

### Estilo

CSS puro com variáveis para os tokens, como o projeto foi gerado. Não precisa de SCSS nem Tailwind.

### Deixar de fora por enquanto

| Pacote | Motivo |
|---|---|
| Tailwind | CSS com tokens cobre 9 telas; se preferir Tailwind, decidir antes da `design-system` |
| PrimeNG | traz visual próprio; conferir também a licença |
| spartan-ng | exige Tailwind |
| NgRx | serviços com signals bastam para este tamanho |
| `date-fns` | `Intl` e poucas funções próprias; reavaliar na Agenda |
| `ngx-mask` | só há um campo de dinheiro; um parser próprio com testes resolve |
| lib de ícones | os mocks usam símbolos de texto (`❯`, `✓`, `◆`) |
| lib de gráficos | as barras são feitas em CSS |

## 3. Arquitetura

```
src/
  styles/            tokens, reset, tipografia
  app/
    core/            sessão, guards, armazenamento, datas, dinheiro
    shared/ui/       componentes reutilizáveis
    layout/          auth-layout e app-shell
    features/
      auth/  rotina/  agenda/  financeiro/  alimentacao/  metas/  carreira/
```

- Componentes standalone, rotas com lazy loading.
- Sem `zone.js`: o estado que aparece na tela fica em signals.
- Cada módulo tem `models`, um repositório (interface) e um serviço com signals.
- **Dados:** a primeira implementação dos repositórios grava no `localStorage`. Quando houver API,
  troca-se a implementação sem mexer nas telas. Os métodos já devem ser assíncronos.
- **Autenticação:** sem back-end ela é só simulada. Não protege dados e não deve guardar senha.
  O guard serve para o fluxo de navegação.
- **Dados de exemplo:** usar valores fictícios, principalmente na prévia do login.
- **Datas:** guardar como `AAAA-MM-DD` no horário local (não usar `toISOString()` para isso) e ter
  um serviço de "hoje" que os testes possam fixar.
- **Dinheiro:** guardar em centavos, como número inteiro.

### Modelo de histórico

| Módulo | Como guardar |
|---|---|
| Rotina | modelo semanal (tarefas e dias) separado das conclusões por data |
| Alimentação | plano de refeições separado do registro diário (refeições, água, hábitos) |
| Financeiro | lançamentos por mês; contas recorrentes geram a cópia de cada mês |
| Candidaturas | status atual com histórico de mudanças; arquivar não apaga |

## 4. Branches

Uma branch por parte, sempre saindo da `main` atualizada e voltando para ela antes da próxima.

**Preparação:** concluída. Os mocks ficam só na máquina local (`corre-dev-mocks/` no `.gitignore`).

| # | Branch | Entrega |
|---|---|---|
| 1 | `chore/tooling` | ESLint, scripts `lint` e `format`, `lang="pt-BR"`, remover a tela padrão |
| 2 | `feat/design-system` | tokens, fontes, CDK, `color-scheme: dark` e componentes base: botão, campo, checkbox, janela, barra de progresso, seletor de opções, cartão de indicador |
| 3 | `feat/auth` | layout de autenticação, login, cadastro, recuperar senha, sessão simulada, guard, destino provisório após o login |
| 4 | `feat/app-shell` | menu lateral (recolhível no celular), rodapé de status, rotas internas, base de armazenamento, sair |
| 5 | `feat/rotina` | dias da semana, tarefas, criar, editar, excluir, histórico por data |
| 6 | `feat/agenda` | calendário, lista no celular, criar, editar, excluir; abre em hoje |
| 7 | `feat/financeiro` | indicadores, contas, entradas, extras, troca de mês, editar e excluir |
| 8 | `feat/alimentacao` | refeições (com edição), substituições (com remoção), água, hábitos, notas |
| 9 | `feat/metas` | listas e itens, criar, editar, excluir |
| 10 | `feat/vagas` | busca, filtro por fonte, detalhe, link do anúncio original, registrar candidatura |
| 11 | `feat/candidaturas` | funil, etapas incluindo "recusada" e "desisti", histórico, arquivar |

Os contadores do menu entram em cada branch de módulo, ligados aos dados reais.
A tela "Hoje" fica para depois do 11, como `feat/hoje`, se você quiser.

Vagas e Candidaturas são duas rotas que compartilham o serviço de dados de `carreira`.

### Correções dos mocks, por branch

| Problema | Branch |
|---|---|
| Janelas sem `Esc`, sem foco e podendo abrir fora da área visível | `design-system` |
| Checkboxes brancos e contraste baixo (textos e bordas dos campos) | `design-system` |
| Login e cadastro sem validação, sem `Enter` e sem conferir a senha | `auth` |
| Prévia do login mostra dados antes da sessão (usar dados fictícios) | `auth` |
| Menu empurra o conteúdo no celular | `app-shell` |
| Agenda abre em dezembro, e os eventos ficam ilegíveis no celular | `agenda` |
| `12.50` vira R$ 1.250,00 | `financeiro` |
| Checkbox da água não faz nada depois de bater a meta | `alimentacao` |
| Canal da candidatura é descartado quando há observação | `vagas` |
| Nota sobrescrita ao escolher a etapa | `candidaturas` |

## 5. Pronto de cada branch

- `build`, `test` e `lint` passam.
- Testes para regras de negócio: validação, dinheiro, datas, progresso.
- Tela comparada com o mock em 1280 px e conferida em 375 px (os mocks não têm `meta viewport`,
  então o layout mobile é definido no app).
- Fluxo principal usável só pelo teclado.
- Estados vazio e de erro tratados.

## 6. Decisões em aberto

| Decisão | Recomendação |
|---|---|
| UI | CDK e componentes próprios, sem Material |
| Estilo | CSS com tokens, sem Tailwind |
| Back-end | começar com `localStorage`; definir a API depois |
| Ligação entre módulos | decidir se candidatura em "entrevista" cria evento na Agenda |
| Primeiro acesso | definir telas vazias e configurações, como a meta de água |
| Pull requests | abrir um PR por branch no GitHub, ou fazer merge local |
