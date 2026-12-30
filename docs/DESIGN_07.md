# Aprova 0.7 · Leitura, retomada e navegação

A página inicial dá prioridade ao estudo. No primeiro acesso, a pessoa pode entrar na primeira aula sem preencher cadastro, escolher outra matéria ou abrir os editais. O painel explica como usar os exemplos, treinar e fazer a prova. Para avançar, é preciso acertar ao menos 80% e cumprir os demais critérios da avaliação.

## O que o estudante encontra

| Onde | Como usar | O que fica registrado |
| --- | --- | --- |
| Início | “Continuar de onde parei” abre a prova ou o treino em curso. Fora de uma tentativa, abre a última aula acessível na parte salva. Simulados e escrita têm atalhos próprios. | Última aula, parte e tentativas continuam no dispositivo. |
| Matérias | Busque uma matéria, assunto, código, habilidade ou edital. Pressione Enter para ir ao resumo dos resultados. | A busca e os filtros ficam na memória da aba durante a navegação. |
| Trilha | Abra um módulo para ver os assuntos. Ao encontrar um pré-requisito pendente, estude o módulo indicado ou explore pelo Estudo livre. | Abrir a aula registra a consulta. A aprovação depende da avaliação. |
| Interesses | Na trilha, use “Marcar interesse”. Em Matérias, escolha “Meus interesses” no filtro de situação. Os primeiros interesses ocupam os destaques da página inicial. | A lista acompanha o perfil no backup local. |
| Leitura | Teste os ajustes na prévia. “Restaurar padrão” prepara os valores iniciais. Confirme para gravar ou feche para preservar as escolhas anteriores. | As preferências salvas sobrevivem à recarga e à exportação. |
| Compras | Em D08.M06, compare dois fornecedores, considere o frete e faça a conferência do troco. | Os valores de teste são temporários. A atividade é livre e sem nota. |

### Progresso e revisões

A contagem de aprovações segue `mastery`, que usa evidências do histórico compatíveis com a matriz atual. As oficinas anteriores mantêm suas rubricas próprias. Uma pessoa pode ter demonstrado domínio e ainda querer rever um assunto.

- **Em andamento** reúne as aulas consultadas, os rascunhos e as tentativas de módulos ainda sem aprovação.
- **Aprovação pendente** também inclui módulos ainda não iniciados.
- **A revisar** usa a fila de habilidades em acompanhamento, os assuntos marcados para revisão e as avaliações concluídas sem domínio. Na página inicial, o lembrete de revisão destaca as habilidades cuja data já chegou.
- **Recomendado** indica o primeiro módulo acessível ainda sem aprovação na ordem da matéria. O modo de estudo altera o acesso. O cálculo do domínio continua sujeito à avaliação.

Quando a última aula perdeu acesso após uma troca de modo ou de matriz, a proposta da tela inicial respeita a trilha atual. O estudante pode voltar ao Estudo livre para acessar a aula anterior.

## Implementação

A interface usa HTML semântico e JavaScript local. `index.html` inclui `experience.css` após a base de estilos e antes das adaptações da escrita. Os arquivos usam a família local DM Sans com alternativas do sistema. O empacotador incorpora os recursos no HTML offline.

| Componente existente | Comportamento e estados | Verificação |
| --- | --- | --- |
| `nav`, `title`, `back` e `render` | Área ativa indicada por `aria-current`. Menu em diálogo no celular e no modo foco. Acesso a busca, tema e leitura no topo. | `tests/navegacao.py` e `tests/acessibilidade.py` |
| `home`, `activity` e `subjectCard` | Orientação inicial, ações de retomada e progresso por aprovação. Os dias da semana têm descrição por extenso para tecnologia assistiva. | `tests/experiencia07.py` |
| `library`, `catalogList` e `discipline` | Resultados agrupados por eixo. Abertura por assunto, parte ou edital, mensagens de estado e navegação de retorno. | `tests/experience.test.js`, `tests/autonomia.py` e `tests/experiencia07.py` |
| `readingForm`, `previewReading` e `applyReading` | Preferências independentes, prévia, confirmação ao restaurar, redução de movimento e marcador de linha. | `tests/support.test.js` e `tests/experiencia07.py` |
| `budgetLab` e `bindBudget` | Formulário com unidades identificadas, mensagens de erro junto ao campo, comparação em texto e gráfico redundante. | `tests/budget.test.js` e `tests/experiencia07.py` |
| `planner`, `lesson` e `movePart` | Plano e modo de estudo, explicações em partes e foco no título da parte escolhida. | `tests/autonomia.py` e `tests/visual.py` |
| `question`, `result` e `notebook` | Controles de resposta, entrega, correção e revisão. | `tests/navegacao.py`, `tests/provas06.py` e `tests/axe.py` |
| `essayLab` | Rascunho e atividades de escrita. | `tests/escrita07.py` e `tests/essayLab.test.js` |

### Busca local

`courseIndex` prepara os textos curtos e os dados públicos dos concursos. Títulos, explicações de partes, termos do glossário e objetivos de aula são normalizados sob demanda e reutilizados nas buscas seguintes. `searchCourses` recebe separadamente os filtros e a situação atual do estudante. Nenhuma resposta, nota pessoal ou alternativa de prova é fonte de busca.

A pesquisa ignora acentos e diferenças de maiúsculas, normaliza os separadores dos códigos e expande uma lista editorial de termos. Experimente “regra de 3”, “por cento”, “LGPD”, “D08.M07” e “IBGE”. A lista de equivalências é limitada. A pesquisa não corrige toda grafia possível. A busca no corpo das partes começa em cinco caracteres para evitar excesso de coincidências inespecíficas.

No recorte do edital, somente os tópicos selecionados participam da busca interna de cada módulo. Um trecho avulso da aula pode pertencer a outro assunto. Em uma prova ativa, o índice omite correspondências internas da aula desse módulo. A rota também verifica o bloqueio. Os resultados diretos priorizam títulos e tópicos. Cada módulo fornece um atalho por consulta e a lista cresce em grupos de oito. Voltar ao catálogo restaura o foco no resultado quando ele ainda existe.

### Preferências e limites

- O tema claro usa marfim, texto escuro e verde-petróleo. O tema escuro tem suas próprias superfícies e cores de texto. O contraste alto mantém as regras de contraste específicas. A escala de espaço vem de `human.css`.
- O tamanho de texto vai até 200%. Largura, espaçamento, tipografia, ritmo da voz, explicação e foco são escolhas independentes. Nenhum ajuste depende de um diagnóstico.
- A redução de movimento respeita a escolha no aplicativo e a preferência do sistema. O marcador opcional sublinha o trecho sob o ponteiro ou toque. Em elementos com fontes de tamanhos diferentes, a posição da linha é aproximada. A faixa não intercepta cliques nem muda a ordem de tabulação.
- O novo campo `lastLesson` inclui as oficinas de escrita anteriores e é separado do último módulo objetivo. `profile.interests` contém IDs do catálogo. Os dois campos são opcionais em backups antigos. A validação ocorre antes da restauração.

### Cálculo do laboratório

O exemplo compara 24 cadernos. A proposta A custa R$ 285,90 após desconto e frete. B custa R$ 278,50. Com limite de R$ 280,00, a opção B deixa R$ 1,50 no orçamento. No caixa fictício, entregar R$ 300,00 produz troco de R$ 21,50. O exercício trata de aritmética e não estabelece regras de contratação pública.

As quantias são inteiros em centavos e as taxas, inteiros em centésimos de ponto percentual. A base do desconto é o lote. A regra declarada arredonda o desconto uma vez ao centavo mais próximo, com empate para cima. O frete é somado depois. Os testes incluem empate, limite exato, pagamento insuficiente, desconto integral, arredondamento de meio centavo e valores de fronteira.

## Verificação reproduzível

Execute a partir da raiz do projeto com Node e o ambiente Python com Playwright. Informe `CHROMIUM_PATH` se necessário. Para incluir as verificações automáticas adicionais, defina `AXE_PATH` apontando para uma cópia local de `axe.min.js`.

```sh
npm run build
node --test tests/experience.test.js tests/budget.test.js
python3 tests/experiencia07.py
python3 tests/acessibilidade.py
python3 tests/autonomia.py
python3 tests/axe.py
```

Para verificar o aplicativo servido, inicie `npm start` e execute `python3 tests/experiencia07.py servidor` em outro terminal. A verificação cobre larguras de 320, 360, 390, 768, 1024 e 1440 pixels CSS, inclusive com ampliação interna a 200%. Também verifica a retomada de uma oficina, o foco de retorno, a consulta por edital, a confirmação de preferências e o cálculo sem alteração do histórico.

A meta de acessibilidade é WCAG 2.2 AA. A automação aponta parte das barreiras. A avaliação completa requer navegação manual, zoom do navegador, equipamentos reais, leitores de tela e testes de compreensão com estudantes. A ampliação interna do texto e a emulação de larguras no Chromium não substituem essas etapas.
