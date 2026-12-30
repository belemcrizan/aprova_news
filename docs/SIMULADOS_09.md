# Simulados na edição 0.9

O resultado de simulado é uma medida de treino. A aprovação em módulo exige uma avaliação de passagem separada, com 80% dos itens válidos e os requisitos críticos aplicáveis.

## Como começar

Entre em **Simulados**. Sem sessão em aberto, a primeira configuração sugere cinco questões sem relógio. Há uma ação para começar com essa configuração. Para mudar de intenção, escolha um cartão e use **Começar**. As opções adicionais mostram nível, assunto, tempo e política de repetição. Se houver sessão em curso, a página prioriza a retomada. A entrega exige confirmação.

| Intenção | Configuração inicial | Como usar |
| --- | --- | --- |
| Treino rápido | 5 questões, com opção de 10 | Marque uma resposta e confira. A alternativa fica registrada quando você pede a correção. |
| Estudo comentado | 10, ajustável até 30 | Escolha o eixo, a matéria e o nível. Leia a solução, consulte um exemplo e siga para a aula ou o reverso. |
| Diagnóstico | 3, 5 ou 10 entre L1 e L3 | Investigue o que revisar. A sondagem fica fora do ajuste individual. |
| Simulado realista | 20, com edital de referência | Treine com o formato da referência, sem conferir respostas durante a sessão. A cobertura é parcial. |
| Matéria ou banca | 10 | Escolha uma das 60 matérias e o perfil de apresentação entre 32 referências. A quantidade depende do estoque. |
| Revisar dificuldades | 5 | Busca outros itens sobre temas com revisões pendentes, erros, brancos, marcações ou dúvidas. |
| Por edital | 10 | Compare os assuntos disponíveis com a referência. Os demais casos de tribunais ficam em **Tribunais**. |
| Personalizado | 10 | Combine filtros ou use a seleção cumulativa das aulas já consultadas. Há tamanhos até 120 itens. |
| Maratona por blocos | 60 | Veja o número do bloco e uma sugestão de pausa a cada dez questões. Há uma única entrega. |
| Meu foco | 10 | Quando o foco de edital está ativo, use os assuntos confirmados da revisão vigente do plano. |
| Prática dirigida | 1 | Acesse pela página do assunto. A tentativa mede uma questão e não altera o ajuste individual. |
| Estudo reverso | Rota vinculada | Comece pelo atalho de Simulados ou pela correção. Os pares de transferência usam banco próprio. |

A preferência e a composição disponíveis aparecem antes do início. A quantidade respeita a matriz filtrada, com uma questão por família e sem repetir IDs de sessões anteriores, salvo autorização. A configuração informa quantos itens já vistos entrariam. Para tratar estoque insuficiente, reduza o tamanho, mude os filtros ou permita repetição de forma explícita. Uma maratona curta ou longa continua sendo treino. A estimativa de dois minutos por questão serve para planejamento pessoal.

## O que é salvo

A estrutura histórica do gerador mantém a edição 0.4.0. A nova seção opcional `flow` com versão 1 registra a modalidade, a política de retorno imediato, as conferências e dúvidas por índice, o estado do mapa e a preferência para ocultar o relógio. A ausência de `flow` em cópias antigas mantém a correção na entrega. A identificação de questões e o cálculo de alternativas das versões anteriores são preservados. O último conjunto de filtros fica em `mockDraft` e a última navegação seletiva em `mockView`. A aplicação valida os tipos e as referências ao restaurar.

- O campo de rascunho do item acompanha a edição e a consulta pelo índice da tentativa. A exportação do relatório não inclui rascunhos pessoais.
- A opção de tempo é uma meta voluntária. Ocultar os números mantém a contagem. Ao sair da página ou ocultar a aba, o relógio pausa. Não há envio automático ao terminar o período.
- Conferir uma resposta individual impede edição posterior. É possível seguir sem conferir e revisar na entrega. Nenhum comentário é exibido durante o simulado realista.
- O mapa informa questão atual, marcação, resposta ou branco por texto acessível. Nas sessões longas começa recolhido. Ao entregar, volte à sessão se quiser revisar brancos e marcações.
- Repetir uma prova concluída exige confirmação. O novo registro mantém as questões e a ordem da prova original, mas começa sem as respostas, o relógio e os rascunhos da primeira tentativa.
- Só a primeira exposição de uma família pode contar no ajuste individual. Correção imediata, diagnóstico e prática dirigida ficam de fora. Contatos posteriores com a mesma família permanecem excluídos mesmo quando a primeira exposição já estava fora do ajuste.

## Ler o resultado e decidir o próximo estudo

O resumo distingue acertos, erros, brancos e pontos líquidos. A fórmula aparece ao lado do resultado. O perfil de treino por julgamento que desconta um ponto mostra essa condição explicitamente. A regra vale para aquela referência. Perfil de banca sozinho não determina pesos, penalidades, mínimos ou nota oficial.

Na referência PRF18, por exemplo, abra **Simulado realista**, escolha o caderno da PRF de 2018 e selecione 10 questões. Em **Ver distribuição e origens**, consulte o tamanho original de 120 itens, o prazo compartilhado com escrita, os mínimos por bloco e o registro de anulações. Acertar uma, errar uma e deixar oito em branco nesse treino dá 10% de acertos e zero ponto líquido. As anulações do caderno original não se aplicam aos itens autorais. Os dez recortes disponíveis não cobrem todas as posições e exigências de suas referências. O cálculo de nota oficial integral, os pesos individualizados por bloco e uma classificação final permanecem indisponíveis.

O relatório recomenda até três pontos com a evidência observada. A revisão abre uma correção por vez. Filtre por erro, branco, acerto, acerto com dúvida ou marcação. Combine matéria e nível com uma busca pelo ID curricular, habilidade ou enunciado. Escolha outro número ou expanda até vinte correções por página. O retorno por questão oferece a resolução, consulta à aula, exemplo, ligação com o estudo reverso disponível na matéria, anotações e marcação de revisão. O botão de áudio lê o conteúdo aberto. O relatório de texto pode ser baixado sem rede.

## Cobertura e limites editoriais

| Indicador | 0.8 | 0.9 |
| --- | ---: | ---: |
| Itens com resolução geral | 910 | 910 |
| Famílias curriculares | 594 | 594 |
| Itens com quatro comentários específicos sobre distratores | 220 | 280 |
| Itens com apenas explicação geral | 690 | 630 |
| Novos comentários específicos sobre distratores | — | 240 |

A reserva de passagem, as atividades de tribunais e o estudo reverso são independentes desse total. Os 60 itens revisados usam um ID por disciplina, de D01.M01.T01.Q1 a D60.M01.T01.Q1. O arquivo [mockComments09.js](../src/mockComments09.js) usa a ordem da versão de autoria. A tela resolve o índice pela alternativa ou proposta apresentada após o embaralhamento. Os 630 itens restantes mantêm a solução geral com aviso de revisão pendente. O registro dos itens revisados não mede equivalência de dificuldade com uma banca.

A explicação de D04 deixou de depender da posição da alternativa no arquivo. Em D60, a nota de atualização informa a redação do art. 144, § 2º, após a Emenda Constitucional 142/2026. A questão histórica usa termo anterior e continua identificada pelo mesmo ID. Consulte o [texto atualizado da Constituição na Câmara dos Deputados](https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html) e as [referências do lote anterior](FONTES_08.md). A consulta de 30/12/2026 é pontual. Revisão docente, análise jurídica por edital e calibração com estudantes continuam pendentes.

## Conferência reproduzível

- `node --test tests/simulados09.test.js` verifica famílias, repetição deliberada, isolamento da nota, alteração indevida de cópias, navegação pelos índices e cobertura dos comentários adicionais. Execute `npm run catalog` antes se os dados ainda não existirem.
- Com as dependências de navegador do README, rode `python tests/simulados09.py` após a compilação e `python tests/simulados09.py servidor` com o servidor local ativo. O roteiro usa dados sintéticos e verifica a interação nos controles, correção imediata, retomada, clique repetido, filtro, relógio oculto, relatório, repetição, PRF18, caderno de 60 itens e seis análises axe a 320 px.
- Os roteiros anteriores mantêm a conferência de dez concursos com vinte itens por concurso. No modo de revisão conjunta, comparam a sequência dos vinte IDs e suas resoluções.
- Ainda é necessário avaliar a facilidade da navegação com pessoas reais, o uso de leitores de tela, as preferências de ritmo e a compreensão dos distratores. A ausência de violações automáticas não substitui essa etapa.
