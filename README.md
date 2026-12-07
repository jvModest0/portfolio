# Portfólio — João Victor Souza Modesto

Desenvolvedor Front-end. Site feito em HTML, CSS e JavaScript puro, sem dependências.

## Projetos

| Projeto | Descrição |
|---|---|
| [Lista de Tarefas](projetos/tarefas/) | Tarefas com filtros e salvamento no navegador (localStorage) |
| [Timer Pomodoro](projetos/pomodoro/) | Timer de foco com anel de progresso em SVG e contador de ciclos |
| [Gerador de Paletas](projetos/paletas/) | Paletas harmônicas em HSL, com travar e copiar cores |
| [Quiz de Front-end](projetos/quiz/) | 10 perguntas de HTML, CSS e JS com placar e explicações |

## Como rodar

Abra o `index.html` no navegador. Não precisa instalar nada.

## Publicar no GitHub Pages

Settings → Pages → Branch `main` / pasta `/ (root)` → Save.
O site fica em `https://jvmodest0.github.io/<nome-do-repositorio>/`.

## Contato

- E-mail: modestojoaovictor21@gmail.com
- GitHub: [@jvModest0](https://github.com/jvModest0)
- LinkedIn: [João Victor Souza Modesto](https://www.linkedin.com/in/jo%C3%A3o-victor-souza-modesto-b60234443/)

## Privacidade e segurança

- **Consentimento (LGPD):** nada opcional é guardado sem permissão. Categorias: essenciais (só a escolha de privacidade), funcionais (tarefas salvas) e fontes externas (Google Fonts). A pessoa pode mudar a escolha a qualquer momento pelo rodapé. Código em `assets/consentimento.js`.
- **Content Security Policy:** só scripts e estilos do próprio site (e Google Fonts, se aceito). Nada de scripts inline.
- **Proteção contra XSS:** texto digitado é exibido com `textContent`; dados salvos são validados ao carregar.
- **Referrer Policy** e links externos com `noopener noreferrer`.
- **security.txt** em `.well-known/` para reportar falhas.
- Página de [privacidade](privacidade.html).

Limitação: o GitHub Pages não permite cabeçalhos HTTP próprios, então proteções que só existem como cabeçalho (como `frame-ancestors`) não podem ser ativadas.
