# Recuperação Atividade Avaliativa II – Prática

- **Curso** — Desenvolvimento de Sistemas
- **Unidade Curricular** — Programação de Aplicativos
- **Docente** — Gustavo Roberto de Souza

## Orientações gerais

- Realize a avaliação individualmente.
- Durante a atividade, é proibido usar celular ou qualquer auxílio de inteligência artificial (IA).
- Utilize HTML, CSS e JavaScript puro.

## Passo a passo — Clonar e entregar

1. Na parte superior da página do repositório no GitHub, clique em **Fork** para criar uma cópia na sua conta.
2. Escolha uma pasta no computador, abra o terminal nessa pasta e clone o **seu fork** com `git clone <url_do_repositorio>`.
3. Abra a pasta clonada no VS Code e desenvolva a atividade.
4. Ao finalizar, execute os comandos abaixo no terminal para registrar e enviar as alterações ao seu fork.

   ```bash
   git add .
   git commit -m "Conclui a atividade de visitas técnicas"
   git push origin master
   ```

   Se a branch do seu fork se chamar `main`, use `git push origin main`.

5. Copie o link do seu repositório no GitHub e cole-o **como comentário na entrega do AVA**.

## Contexto

O SENAI organiza visitas técnicas a empresas para que os estudantes conheçam, na prática, processos de produção, logística e automação. A coordenação precisa de uma agenda digital para cadastrar novas visitas, consultar as visitas programadas e retirar da programação aquelas que forem canceladas.

O cabeçalho, o formulário e o espaço da listagem já estão preparados. O arquivo `script.js` contém dois exemplos de visitas em um array de objetos. Implemente a lógica do sistema nesse arquivo. Você também deverá criar o HTML dos cards em uma string, inseri-lo na página com `innerHTML` e escrever os estilos dos cards e de seus botões no `style.css`.

## Dados da visita

Cada visita deve ter um **ID único**, gerado pelo sistema, e armazenar **empresa, cidade, área, turma, professor responsável, data, horário de saída, número de vagas e observações**. Apenas as observações são opcionais. O número de vagas deve ser um inteiro maior que zero.

## Funcionalidades e comportamento esperado

| Funcionalidade | Comportamento esperado |
|---|---|
| **Listar** | Ao abrir a página, exiba as duas visitas do array inicial. Mostre cada visita em um card com seus dados e um botão **Excluir**. |
| **Cadastrar** | Ao clicar em **Cadastrar visita**, valide os campos. Se houver dados inválidos, informe o problema e impeça o cadastro. Se estiverem corretos, adicione a visita ao array com um ID único, atualize a listagem e limpe o formulário. |
| **Excluir** | Ao clicar em **Excluir**, peça confirmação. Se a exclusão for confirmada, remova apenas a visita selecionada pelo ID e atualize a listagem. |
