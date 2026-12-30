# Teste de habilidades em 0.9.2

## Alcance e uso

A sondagem é opcional. A pessoa pode escolher a matéria, uma habilidade, um recorte de edital ou a seleção geral. Pode pular questões, encerrar antes, mudar as sugestões e acessar a biblioteca a qualquer momento. A sondagem não interfere na prova do módulo nem na aprovação de 80%. Nada nela permite inferir escolaridade, deficiência ou uma condição clínica.

O banco de 0.9.1 mantém seus 154 itens em 134 tópicos. A extensão traz uma situação autoral para cada um dos outros 460 tópicos. As 614 questões cobrem 594 tópicos, 60 disciplinas e 10 eixos. Cada questão fornece três alternativas com uma explicação específica para cada opção. A correção indica a fonte oficial nos 149 itens adicionais com referência cadastrada, incluindo todos os novos do eixo VI. O material aguarda parecer externo. O aluno deve observar a data e a edição indicadas no edital ao estudar normas.

| Nível editorial | Novas | Total |
| --- | ---: | ---: |
| L1 | 19 | 22 |
| L2 | 172 | 219 |
| L3 | 221 | 298 |
| L4 | 43 | 65 |
| L5 | 5 | 8 |
| L6 | 0 | 1 |
| L7 | 0 | 1 |

Os níveis orientam o estudo. A distribuição das questões é desigual e o estoque da maioria dos tópicos é de uma questão. A presença no banco indica cobertura inicial, sem validação psicométrica, reprodução de peso de banca ou medida de domínio do tópico. A escrita aparece em questões objetivas sobre planejamento e critérios. A produção de texto livre deve ser praticada no espaço de escrita.

## Escolha das questões e privacidade da correção

1. A tela de configuração mostra o tamanho disponível, a distribuição inicial e o que ficou de fora. Há opções de 5, 10, 20, 30, 40 ou 60 itens, limitadas ao estoque inédito.
2. A seleção distribui os casos por eixos e tópicos, com preferência por assuntos menos observados e pelo nível disponível mais próximo. Cada questão tem uma família própria. Apresentar um item já o retira do próximo sorteio, inclusive se a pessoa pular ou consultar.
3. Dentro de cada bloco de até dez casos, a seleção considera apenas os blocos fechados. As questões abertas permanecem sem gabarito ou indicação de acerto na interface. O funcionamento é local. O arquivo da aplicação contém as questões e as respostas.
4. Ao fechar o bloco, duas respostas independentes sucessivas de mesmo nível no tópico podem mudar o nível pretendido. Dois erros reduzem um nível. Dois acertos elevam um nível, exceto quando a pessoa marca dúvida em pelo menos um deles. Nesse caso, procura-se o mesmo nível. Se já tiver acabado, usa-se o mais próximo disponível. O intervalo vai de L1 até L7.
5. A confiança é opcional, fica no aparelho e integra a cópia de segurança. A escolha em branco descarta a confiança. Ler em voz alta e ajustar a tela preservam o resultado. Consultar material de estudo marca o bloco como assistido. Não usamos tempo de leitura para classificar respostas.

## Interpretação

O relatório considera apenas os blocos encerrados até o teste selecionado. O placar da sessão aparece separado da evidência recente acumulada por tópico. A janela cobre os 30 dias anteriores à consulta. Respostas assistidas, em branco, repetidas e fora da janela ficam fora do denominador válido. O número de consultas e o de brancos podem se sobrepor.

| Condição por assunto e faixa de dificuldade | Descrição provisória |
| --- | --- |
| Nenhuma resposta independente recente | Sem evidência recente |
| Nenhum nível com cinco respostas independentes | Indício inicial |
| Menos de 60% | Precisa de base |
| De 60% até menos de 80% | Em desenvolvimento |
| De 80% até menos de 100% | Consistente na amostra |
| 100% | Pronto para desafiar-se |

A partir de cinco observações no mesmo nível, a menor proporção entre as faixas que atingem o mínimo orienta o resumo do assunto. As faixas com menos de cinco continuam visíveis na contagem. Não há classificação geral da pessoa. O texto descritivo do mapa e as contagens brutas anteriores permanecem disponíveis.

Um reteste usa questões diferentes e mantém a origem do recorte. Quando o estoque acaba, o plano explica o motivo e oferece estudo. Apenas D01.M12.T01, D01.M15.T01, D02.M01.T02, D08.M07.T01 e D46.M04.T01 têm mais de uma questão. Os outros 589 tópicos ainda precisam de novas formas para reteste específico. Um novo teste geral ou por matéria pode continuar pelos demais tópicos.

A comparação por nível exige ao menos cinco amostras válidas anteriores e cinco atuais no mesmo tópico e nível, com denominadores iguais. O estoque atual não sustenta duas séries assim. O mapa explicita a insuficiência. Mesmo com estoque ampliado, a diferença entre duas proporções não demonstraria por si só evolução individual.

## Plano pessoal

O recorte já limita os assuntos ao objetivo escolhido. A ordem respeita o assunto destacado manualmente, depois traz temas com erros, temas sem resposta independente recente e os demais. Os empates dentro de cada grupo consideram a razão `(erros ponderados + 1) / (respostas ponderadas + 2)`, em ordem decrescente. Os últimos sete dias têm peso dois. Até 30 dias, o peso passa a um. Os acréscimos de um e dois reduzem o efeito de amostras pequenas. A fórmula só ordena sugestões. Empates remanescentes favorecem temas mais observados no teste atual e depois a ordem do recorte.

Os ritmos leve, equilibrado e intensivo sugerem respectivamente 20, 10 e 5 minutos por assunto, limitados pelo tempo disponível. Pode-se selecionar 10, 20, 30 ou 60 minutos e ajustar a prioridade. O relatório separa dúvidas e erros a revisar, pontos fortes com evidência suficiente, erros independentes e tópicos por avaliar. O mapa mostra até vinte assuntos por página. A exportação de texto inclui todas as páginas e as exclusões pessoais. Restaurar sugestões conserva o tempo escolhido e o histórico.

O plano usa o recorte declarado, sem presumir pesos oficiais, dependências entre matérias ou data de prova. Não há agenda semanal automática nesta etapa.

## Compatibilidade e verificação

A função `extendSkills092()` ativa a extensão uma vez. Sessões anteriores sem edição continuam com a ordem original e seus campos históricos. Sessões novas registram a edição 0.9.2, ritmo, confiança em rascunho e escolhas confirmadas. A restauração reconstrói a ordem do banco correspondente a cada sessão e verifica as escolhas e os campos permitidos.

Para conferir o banco e a compatibilidade, execute na raiz do projeto.

```sh
node --test tests/skills091.test.js tests/skills092.test.js
node scripts/build.mjs
python tests/skills091.py
python tests/skills092.py
```

Os testes do navegador usam Playwright com Chromium e a variável AXE_PATH apontando para axe.min.js. Com o servidor do projeto na porta 4173, repita os testes Python com o argumento `servidor`. O teste novo verifica três estados com axe e larguras de 320 a 1440 pixels. A automação não substitui testes manuais com tecnologias assistivas e pessoas usuárias.
