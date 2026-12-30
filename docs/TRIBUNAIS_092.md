# Tribunais em 0.9.2

## Como praticar a leitura de um recorte

Abra **Tribunais**, escolha a edição e procure **Entenda o recorte**, logo abaixo da configuração da sessão. Expanda a situação, consulte os dados da ficha e escolha uma das três leituras. Use **Conferir meu raciocínio** para comparar a escolha com a conclusão, ler a justificativa e identificar o que os dados permitem afirmar.

Em seguida, tente responder à pergunta de **Mude um dado** antes de abrir a segunda resolução. **Tentar de novo** limpa a escolha e devolve o foco à primeira opção. A situação pode ser lida em voz alta quando o recurso de leitura está disponível.

Cada uma das duas aulas da edição ganhou um caso com resolução e uma análise do limite da regra apresentada. Nos resultados de uma sessão encerrada, abra uma questão e use **Rever o guia desta questão** para consultar o objetivo curricular correspondente. O tópico do guia vem do item da tentativa, inclusive ao filtrar a revisão.

| Edição | Leitura da ficha | Aplicação na primeira aula | Aplicação na segunda aula |
| --- | --- | --- | --- |
| TJSP25 | Tempo conjunto e reservas para escrita | Posse funcional do bem | Julgamento individual ou colegiado |
| TJDFT22 | Duas condições objetivas de pontuação | Objetos da delegação | Vínculo pessoal e participação anterior |
| TRF324 | Conferência dos mínimos por bloco | Contagem com feriado | Documento e requisitos da medida |
| CPNUJE24 | Abertura e retificação 3 | Composição da Justiça Eleitoral | Cargo eletivo e diplomação |
| TST17 | Quantidade de enunciados e pesos | O alcance dos comprovantes | Adicional e remuneração da hora inteira |
| TRT225 | Código e especialidade do cargo | Suspensão e dias restantes | Conhecimento dos fatos pelo preposto |
| STJ24 | Cargos alcançados por uma alteração | Mudança de conveniência | Nomeação, posse e exercício |
| STF13 | Identidade da seleção e data do ato | Controle financeiro ou inconformismo com sentença | Correção dos próprios dados |

## Alcance e fontes

As oito situações têm 24 opções comentadas, oito perguntas de continuidade e 16 aplicações nas aulas. São materiais de leitura sem nota. As escolhas duram apenas enquanto a ficha permanece aberta. Não há gravação de acertos, criação de tentativa, alteração de nível ou desbloqueio de módulo. Uma sessão de simulado parcial em andamento oculta as situações, aplicações e relatórios da mesma edição até a entrega.

Os dados de referência vêm de `exam`, `program` e `docs` nas fichas existentes em `src/tribunais.js`. As aplicações usam as premissas das respectivas aulas, com artigos e endereços já indicados em `units`. Os boletins, pessoas, datas de exercícios e reservas de tempo são exemplos didáticos. O material não inclui nova conferência de legislação, atos, retificações ou gabaritos. Consulte a documentação do cargo e do período aplicáveis. A revisão jurídica e pedagógica independente permanece pendente.

As atividades ficam separadas de `bank` e de `courtHistory`. O estoque permanece em 150 itens autorais por edição, 1.200 no total. A cobertura é parcial. Os cálculos exemplificam uma etapa de leitura e não geram classificação ou nota oficial.

## Verificar

- Execute `node --test tests/courts092.test.js tests/tribunais09.test.js tests/tribunais091.test.js` para verificar as oito edições, vínculos curriculares, quantidades, respostas da ficha, isolamento durante a prova e compatibilidade com o histórico.
- No navegador, em uma ficha, tente conferir sem escolher, escolha pelo teclado, confira as três opções e a segunda situação e use **Tentar de novo**. Confirme que o exercício não criou tentativa.
- Inicie o simulado parcial, pause e abra a ficha do mesmo recorte. Confira que o exemplo guiado fica indisponível durante a tentativa. Após a entrega, abra uma questão, navegue ao guia e confira o ID do tópico.
