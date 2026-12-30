# Simulados e correção em 0.9.2

## Escolher a atividade

Em **Simulados**, o treino rápido permite conferir a resposta depois de marcar e confirmar. Para testar sua memória sem consulta, escolha **Simulado rápido**. O atalho no treino abre uma sessão com correção final e conserva o recorte visível. O seletor próprio oferece 5, 10 ou 15 itens e permite escolher todos os assuntos disponíveis, dificuldades ou aulas já consultadas. O diagnóstico continua limitado a 3, 5 ou 10 itens de L1 a L3.

Abra **Ajustar assunto, dificuldade e tempo**. Depois de escolher matéria, o seletor de módulos mostra o que está acessível. O seletor de objetivos aparece após escolher módulo. Cada família temática fornece no máximo uma questão no mesmo caderno. Para um único objetivo, escolha uma questão ou use **Reduzir a quantidade**. Se nem a menor sessão rápida couber, é possível configurar uma sessão menor. O diagnóstico conserva os próprios tamanhos e o limite de nível. Para repetir questões já vistas, marque a opção de repetição de forma explícita.

**Ver distribuição e origens** informa matérias, níveis, blocos e, nos recortes documentais, quantos tópicos do mapeamento local têm itens na amostra. Uma questão relacionada a uma exigência é evidência de presença do tema. O edital pode cobrar outros conteúdos e ter pesos, prazos, mínimos ou regras próprias. Os recortes de concurso continuam parciais. Os formatos de banca descrevem o tipo de resposta e a regra de pontos adotados no exercício. Os níveis são estimativas editoriais.

## Resolver e retomar

- Marcar uma opção registra a escolha. **Deixar em branco** a apaga enquanto estiver editável. A marcação de revisão é independente.
- **Próxima em branco** e **Próxima marcada** percorrem a sequência original e voltam ao começo quando necessário. O mapa mostra a posição atual, as respostas, os brancos e as marcações em texto acessível e símbolos.
- **Pausar e sair** permite retomar na mesma posição. Verifique o aviso de gravação antes de fechar a página. Um conflito entre abas ou uma falha do armazenamento pode suspender as gravações.
- A conferência de envio mostra os totais e oferece voltar ao primeiro branco ou à primeira marcação. Só a confirmação encerra a sessão.
- A correção de um treino conferido fica disponível para a questão fechada. A de um simulado fica disponível após enviar. Repetir o caderno cria outra tentativa e bloqueia a consulta ao relatório que contém os itens em curso. O pacote offline inclui os dados para corrigir localmente e não oferece fiscalização contra inspeção do código.

## Ler o resultado

A taxa geral divide acertos por itens válidos, incluindo brancos. A precisão divide acertos por respostas enviadas. Se você deixou todas em branco, a precisão aparece como **sem amostra**. A pontuação líquida desconta a penalidade do formato por resposta errada. Os totais por blocos de dez mantêm a numeração da prova, inclusive no último bloco incompleto.

O caderno de erros reúne as respostas erradas por matéria. Brancos, dúvidas, marcações e trocas têm filtros próprios. Cada filtro mantém o número e o ID originais. O aplicativo memoriza o último filtro e a posição da correção consultada. **Imprimir esta vista** usa a parte visível da revisão. O relatório em texto inclui todas as respostas da sessão, comentários e exemplos quando cadastrados.

Nenhum treino, diagnóstico ou simulado libera a etapa seguinte. A aprovação requer a prova de passagem do módulo, com pelo menos 80% e os demais critérios do módulo.

## Tempo e compatibilidade

O relógio é opcional e não encerra a sessão. Usa um contador monotônico enquanto a questão está em primeiro plano. Intervalos de amostragem acima de 15 segundos são descartados para evitar imputar tempo de suspensão do aparelho. A estimativa de atividade considera até dois minutos depois da última interação. Uma pessoa pode continuar lendo por mais tempo. O aplicativo não registra quais teclas foram usadas. A gravação periódica ocorre a cada dez segundos e também na pausa.

Os campos adicionais são opcionais para a leitura de cópias antigas.

| Campo | Significado |
| --- | --- |
| `selection.module`, `selection.topic` | Recorte explícito, validado contra cada item. |
| `flow.changes` | Trocas ou remoções de opção depois da primeira escolha, por posição. |
| `clock.active` | Milissegundos estimados de atividade, sempre entre zero e o tempo observado. |
| `mockView.block` | Bloco de dez selecionado na última revisão. |

## Conteúdo e verificação

`src/general092.js` contém 60 casos novos em 60 famílias de D08 a D14, distribuídos pelos sete níveis. Cada caso registra habilidade, motivo do nível, uma solução, quatro análises de distratores e uma ilustração por alternativa. Nos formatos de julgamento a ilustração acompanha a hipótese proposta. Esses itens são autorais e aguardam revisão humana. Não são reservas da avaliação do módulo.

`node --test tests/simulados092.test.js` confere unicidade, vínculos, cálculos e leituras de referência, associação de comentários e exemplos com as alternativas embaralhadas, filtros, relógio, custos de erro e compatibilidade. Os testes sintéticos não medem dificuldade empírica nem substituem parecer editorial.

Com Playwright, Chromium e axe configurados conforme o README, execute `python tests/simulados092.py` após gerar o HTML offline. Com o servidor local no ar, execute `python tests/simulados092.py servidor`. A variável `PORT` permite usar outra porta. O roteiro percorre cinco estados com axe em tela de 320 px, incluindo revisão antes do envio, retomada, teclado, recortes e explicações por alternativa.
