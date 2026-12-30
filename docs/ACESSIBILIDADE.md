# Acessibilidade e aprendizagem

## Verificações para 0.9.2

A seleção de caminhos utiliza botões com nome e estado identificáveis. A troca move o foco para o título do trecho. Dúvida e favorito são marcações independentes, sem exigência de diagnóstico. O cálculo mantém os números tabulares e explica a base de cada operação. Os campos inválidos recebem foco e instrução em texto. O menu em janelas de pouca altura evita que as últimas rotas fiquem fora da área preferencial de navegação. Os alvos de navegação preservam ao menos 44 px de altura.

A primeira execução visual identificou um link da lateral fora da área visível após a inclusão do caderno. A revisão reduziu margens e usa o menu compacto em alturas até 48 rem. A regressão final usa as mesmas regras do axe. Consulte o [relatório](EXECUCAO_092.md) e as [capturas](IMAGENS_092.md). O teste dos 594 objetivos em largura de 320 px mede conteúdo presente, reflow horizontal, ausência de notas indevidas e retomada. As verificações do axe abrangem uma amostra diferente.

**Pendente de avaliação humana.** Com consentimento, convide pessoas de escolaridades e formas de acesso diversas, sem exigir diagnóstico. Inclua navegação por teclado e leitores de tela em desktop e celular, toque, modo de foco, zoom até 400%, falta de voz local, baixo contraste externo e compreensão de números. Peça que a pessoa escolha um objetivo, guarde uma dúvida, faça uma conta, confirme uma questão, interrompa e retome. Meça erros, pedidos de ajuda, tempo e compreensão do retorno sem armazenar textos pessoais. Interrompa se houver desconforto. Registre impedimentos de acesso ou perda de resposta como bloqueadores e repita a tarefa após a correção.

## Verificações para a 0.9.1

Teste a 320 px, a 200% e com teclado. Confira o banner sem ilustração em tela tranquila, a aula de Federação, as duas alternativas de julgamento e a leitura dos percentuais em voz. Na prova, mova a escolha antes de confirmar. Depois, confira o anúncio e a impossibilidade de mudar a resposta. Ative a opção de só receber o resultado na entrega. O simulado deve manter as escolhas editáveis e o gabarito oculto.

Em Minha evolução, abra o filtro adicional e navegue pela tabela sem depender do gráfico. No nivelamento, experimente uma matéria sem itens e volte ao modo geral. Veja [capturas](DESIGN_091.md). As verificações de DOM não substituem sessões consentidas com candidatos, leitores de tela reais e dispositivos de baixo custo.

## Percursos de 0.5.0

1. Use Tab para chegar a Modo de estudo e escolha Estudo livre pelo teclado. Confira se a seleção mantém o foco e se a confirmação é comunicada. Abra um módulo avançado e volte ao modo guiado sem perder a posição da prova.
2. Em Meus editais, monte um foco com a seleção de assuntos. O editor também aceita texto. Salve e confira títulos, duração, justificativas, elementos de progresso e impedimentos em palavras. Verifique a ordem de navegação e a indicação de abertura externa das fontes.
3. Revele a resposta de um cartão e confira se o foco chega à explicação. Marque uma avaliação, desfaça e retome. A revelação é voluntária e não depende de gestos, som ou contagem regressiva.
4. Teste a 320 px, com fonte ampliada a 200%, espaçamento, contraste e tema escuro. Confira manualmente teclado, narração do numeral, da unidade e da operação, contraste de foco e retorno após modais. O zoom de texto interno e o zoom do navegador devem ser avaliados separadamente.

Os arquivos `tests/autonomia.py` e `tests/axe.py` complementam os roteiros anteriores. A validação com usuários que usam tecnologias assistivas e com diferentes necessidades de leitura, cálculo e atenção segue pendente. Detalhes da execução estão no [registro](EXECUCAO.md).

## Escolha do estudante

Cada pessoa pode combinar os recursos. O sistema não pede informações sobre deficiência, transtorno, diagnóstico ou tratamento para liberar um ajuste. Os controles são voltados a necessidades de uso como acompanhar uma frase, localizar uma etapa, distinguir grafias, entender quantidades ou retomar um trabalho interrompido.

| Se a pessoa quiser… | Onde experimentar | Verificação esperada |
| --- | --- | --- |
| Entender por onde começar | Início → Por onde começo? | Um roteiro curto apresenta o objetivo de cada tela e leva às matérias |
| Reduzir distrações | Ajustar leitura → Modo foco | O menu lateral é recolhido, com navegação disponível pelo botão de menu |
| Ler textos menores por vez | Aula → Parte da aula | A próxima parte recebe o foco e a posição é retomada ao voltar |
| Alterar apresentação | Ajustar leitura | Fonte até 200%, alternativa tipográfica, espaçamento, contraste e tema podem ser combinados |
| Conhecer palavras novas | Aula → Palavras desta aula | Cada termo recebe uma definição curta e adequada ao módulo |
| Experimentar sem pressão | Aula → Experimentar sem valer nota | Cada escolha produz comentário. A experiência não registra uma reprovação |
| Ouvir conteúdo | Ouvir esta parte, Ouvir questão, Ouvir proposta e Ouvir explicação | A voz é local e o ritmo é ajustável. O estudante pode interromper e repetir |
| Distinguir grafias | Questões de Língua Portuguesa → Soletrar opções ou proposta | Letras, acentos e cedilha são pronunciados separadamente. Não há indicação de acerto enquanto a prova está aberta |
| Entender a posição de cada algarismo | Matemática → Numeração | A decomposição de 4.036 inclui a casa das centenas. O texto explica por que o zero permanece |
| Entender sinais e distância | Numeração → Reta numérica | Em −3 até 5 há oito movimentos. O percurso pode ser repetido e desfeito |
| Retomar a atividade | Pausar e sair → Início | A prova mantém seleção, questão atual e marcações. O rascunho da escrita também é local |
| Rever um erro | Caderno de erros → Treinar novamente | No piloto de Numeração, a habilidade volta em duas questões do treino de recuperação. A evolução separa respostas sem ajuda |

## Roteiro de validação com pessoas

Convidar estudantes com diferentes preferências, experiências de escolarização e formas de acesso. Incluir pessoas que convivam com dificuldades de leitura, atenção e processamento numérico, além de usuários de teclado e leitores de tela. Tornar a participação voluntária e dispensar a informação de diagnóstico. Usar dados de teste. Pedir autorização antes de qualquer gravação ou compartilhamento.

1. Peça que a pessoa encontre a primeira aula sem explicar onde clicar. Observe o primeiro ponto de hesitação e o que ela esperava encontrar.
2. Convide-a a ajustar o texto para uma leitura confortável. Peça que desfaça uma configuração e veja se consegue recuperar a anterior.
3. Peça que explique o papel do zero em 4.036 usando o quadro interativo. Em seguida, use outro número para verificar transferência.
4. Faça uma pausa entre dois passos. Peça que a pessoa retome a aula e descreva o que fará a seguir.
5. Convide-a a responder uma questão, localizar a explicação e tentar um novo exemplo. Pergunte como ela soube o que errou.
6. Antes de entregar uma prova, pergunte quais condições liberam a próxima aula e como voltar a uma questão em branco.
7. Solicite a escrita de uma resposta curta e a localização do comentário de um critério. Pergunte como a nota foi obtida e o que a pessoa mudaria.
8. Peça que exporte os dados de teste e identifique o aviso de privacidade. Apague os dados de teste no final.

Registre se cada tarefa foi concluída com autonomia, com ajuda ou se foi interrompida. Anote a ação que gerou dúvida e a melhoria sugerida. Evite usar velocidade de leitura como medida isolada de aprendizagem. Valide as mudanças com as pessoas que encontraram cada dificuldade.

## Ampliação para 350 aulas novas

- Abra **Questões**, selecione uma das 59 matérias objetivas com o teclado e confira se o foco continua no seletor. A oficina escrita tem um link separado.
- Abra a aula D46.M01. Experimente o aquecimento com Enter, avance até a segunda parte e recarregue. A leitura deve voltar à parte escolhida. Use “Onde posso me confundir?” e confira se a afirmação incorreta é identificada em texto.
- Na tela de 320 pixels, resolva o nível 7. As proposições devem ficar separadas em linhas e as opções devem quebrar sem rolagem horizontal. A correção indica a primeira divergência da sequência. O botão de revisão leva ao trecho correspondente.
- Em uma prova de 30 questões, confira 23 e 24 acertos em tentativas consecutivas. Verifique o bloqueio, a liberação e o histórico depois de exportar e restaurar a cópia. Teste também o anúncio de uma atualização por voz e a navegação por teclado do mapa da prova.

## O que ainda exige validação

- Verificar a experiência com NVDA, VoiceOver e TalkBack, em especial o mapa da prova, avisos de correção e as atualizações da reta numérica.
- Conferir pronúncia de termos, sinais e notação em vozes disponíveis em diferentes sistemas. Preservar o texto original e a soletração opcional.
- Validar contraste em ambientes variados, teclado físico, ampliação nativa do navegador, textos longos, reorientação da tela e a apresentação de alternativas.
- Confirmar a facilidade de uso da versão móvel e da restauração de dados em navegadores que limitam armazenamento de arquivos locais.
- Fazer revisão pedagógica dos exemplos, intervenções e distratores. Um relatório automatizado sem ocorrências não assegura conformidade integral ou adequação a todas as pessoas.

## Referências para desenvolvimento

- [W3C · Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/)
- [W3C · Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)

## Aprofundamentos e simulados da versão 0.4.0

A aula mantém o modo por partes. O botão de aprofundamento move o foco para a lista de assuntos. Cada registro tem título descritivo, estimativa de tempo sem limite, leitura do conteúdo visível, identificação de um caso e uma segunda solução que pode ser aberta no momento escolhido. As preferências de leitura integral também abrem as resoluções. As anotações são locais.

Nas atividades de leitura, experimente a primeira escolha, peça uma pista e mude a resposta usando apenas o teclado. Nos cálculos, teste a vírgula decimal, o separador de milhar, mais de duas casas, a marcação de campo inválido e o retorno ao exemplo. No simulado, confira a pergunta lida em voz alta, a soletração, os estados em branco e respondido, a tela de confirmação e a leitura das correções abertas. Verifique também o foco após pausar ou retornar.

`tests/aprofundamento.py` percorre as novas telas com dados sintéticos e os controles das três atividades, incluindo larguras de 320, 390, 768 e 1.280 pixels com preferências de fonte, espaçamento, alto contraste, modo escuro, foco e ampliação a 200%. O teste de interface usa aprovação real no motor local antes de abrir as aulas posteriores. `tests/axe.py` amplia a inspeção automática. Esses ensaios não reproduzem a experiência completa de quem usa leitores de tela, linha braille ou outras tecnologias assistivas. O roteiro com participantes permanece em aberto.
