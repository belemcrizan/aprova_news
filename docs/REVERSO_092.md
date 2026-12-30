# Estudo reverso por tópico em 0.9.2

## O que está disponível

O catálogo passa de 93 para 165 dos 594 tópicos (27,8%) em 132 módulos. A expansão cobre 24 disciplinas com 72 pares autorais, 144 itens objetivos, 576 justificativas e duas propostas de produção textual. São 39 rotas principais novas e 33 rotas específicas de tópico. A soma com os pares adicionais de porcentagem chega a 167 pares, 334 itens, 1.336 razões e sete propostas de escrita. Os itens são formativos e não contam como prova, simulado ou evidência dos 80% para aprovação.

Faltam 429 tópicos para o primeiro par. O reteste inédito no mesmo tópico continua restrito a porcentagem. A interface avisa quando o estoque termina e identifica a repetição. Um acerto numa segunda situação na mesma visita não demonstra retenção dias depois. O nível atribuído é uma estimativa editorial. Os novos itens aguardam revisão independente. A checagem de formato e as amostras de cálculo não certificam a qualidade de todos os itens.

## Percurso reproduzível

1. Em Estudo reverso, pesquise `D08.M06`. Há três habilidades. Para praticar valores em reais, pesquise `D08.M06.T03` e escolha cinco minutos. A sugestão de fila considera cinco minutos por par ou dez com escrita. É possível estudar sem limite e fora da fila.
2. Responda à primeira situação. Com teclado, use Tab para ir às opções, setas para escolher e o botão de confirmação para enviar. A comparação identifica a seleção, a resposta correta e os motivos de cada opção. A escolha de uma dificuldade é voluntária. Pedir pista marca a ajuda no respectivo item.
3. Em Estudar o conceito, veja os passos ou outro exemplo. Na atividade de dinheiro, a conta em centavos mostra por que três itens de R$ 2,45 somam R$ 7,35. O segundo contexto vem da ficha do mesmo tópico. Registre uma explicação opcional, abra o guia e retorne para testar a aplicação em uma situação nova.
4. Confira o resumo, retome uma etapa menor se precisar, marque uma revisão e escolha outro tópico. Abrir a prova encaminha para o módulo correspondente. Em `D05.M03.T03`, escreva sobre causalidade, confira os critérios e compare o texto com um modelo. É autoavaliação sem atribuição automática de nota.

## Identidade e compatibilidade

O arquivo `src/pairs092.js` guarda uma entrada de seis linhas por habilidade. A primeira contém a chave curricular e o título. O sinal `+` indica rota específica porque o módulo já possui uma rota principal. Seguem conceito, três etapas, exemplo com erro típico e pista, diagnóstico e aplicação. Em cada questão os dois algarismos representam nível e posição final da resposta, a partir de zero. O primeiro par opção e justificativa do original traz a solução. Ambos se deslocam juntos para a posição editorial fixa. Alterações de conteúdo publicado exigem nova identidade e manutenção da versão anterior.

O navegador aceita a rota exata `#reverso/D01.M02.T01` e recupera a mesma tentativa de `D01.M02`. O tópico `D01.M02.T02` tem ciclo próprio. Os registros antigos continuam sem `keyVersion`. Os novos recebem `keyVersion: 2` para reconstruir as identidades `.R092.A` e `.R092.B`. A versão do objeto `reverse` continua em 1. O instante de confirmação `at` e a duração pretendida `minutes` são opcionais para ler cópias anteriores. A validação verifica tópico, versão, resposta, fase e fila sem recalcular o histórico formal.

## Verificação

- `node --test tests/reverse092.test.js` confere rotas, versões, registros a cada resposta, estoque, justificativas, posições, tempo e uma amostra de gabaritos.
- Após `node scripts/build.mjs`, use `python tests/reverse092.py` no arquivo local ou acrescente `servidor` com a aplicação na porta 4173. São necessários Playwright, Chromium e `AXE_PATH`. A suíte verifica transbordamento e axe em quatro estados. A regressão `tests/reverso09.py` também cobre a ampliação de texto, a restauração e a consulta.
- A revisão humana com usuários de tecnologias assistivas e a avaliação editorial por especialistas continuam pendentes.
