# Aprova Concursos 0.8.0 · provas de passagem

30 de dezembro de 2026 · [base 0.7](https://github.com/belemcrizan/aprova_news/commit/264a44418d370c73721d79a74197807a0f4cf2a4) · [implementação](https://github.com/belemcrizan/aprova_news/commit/294bcdabb92a188a4dfa1719680c43203f7af969) · [plano](PLANO_08.md) · [testes](../reports/qa08.json) · [métricas](../reports/progress08.json)

## Resultado e limites

Os 346 módulos que usavam cinco situações recorrentes em cada caderno receberam 1.384 questões de elaboração própria, quatro por módulo. Cada questão traz todos os dados necessários para a resposta. Cada caderno oferece um novo caso de aplicação e um de interpretação. Esses dois casos ocupam posições de L2 e L3 existentes nas cinco matrizes escolares. A escolha permite alcançar inclusive quem cursa o fundamental. As posições de L1 e de L4 a L7 permanecem como estavam.

| Indicador | 0.7 | 0.8 |
| --- | ---: | ---: |
| Módulos com aula | 364 | 364 |
| Módulos objetivos com cadernos A e B | 359 | 359 |
| Oficinas discursivas | 5 | 5 |
| Cadernos de passagem | 718 | 718 |
| Capacidade de montagem, somadas as faixas de nível | 30.156 | 30.156 |
| Cadernos de cinco situações recorrentes com casos individuais adicionais | 0 | 692 |
| Contextos por caderno nesses 346 módulos | 5 | 7 |
| Itens exclusivos de simulado | 910 | 910 |
| Exemplos resolvidos nas aulas e aprofundamentos | 2.999 | 2.999 |
| Testes Node aprovados | 194 | 202 |
| HTML autônomo em bytes | 3.897.733 | 4.584.216 |

Há 692 itens novos em L2 e 692 em L3. São 1.384 estímulos com 1.384 chaves de módulo, parte e operação. A família identifica o objetivo editorial e não garante diferença psicométrica. As 6.920 justificativas incluem 1.384 resoluções corretas e 5.536 explicações de distratores. O embaralhamento, a escolaridade, a banca e o formato não multiplicam essas quantidades. As 30.156 posições são a capacidade de 359 bancos com até 84 posições somando A e B. As provas servidas têm 20 ou 30 itens.

**A meta de diversidade continua aberta.** As outras 18 ou 28 questões dos cadernos afetados ainda combinam cinco situações de base. Contando cada situação apenas uma vez, há 7 contextos para 20 questões (35%) ou 30 (23,3%). A referência de 80% de contextos exigiria mais 9 ou 17 contextos por caderno, mantendo os cinco atuais. Esse indicador difere do corte de aprovação de 80%, que está ativo. Os 13 bancos objetivos fora do lote conservam a seleção anterior.

- [Inventário antigo](INVENTARIO_07.csv) e [atual](INVENTARIO_08.csv) · aulas, origens, exemplos e formas.
- [Registro por ID](CASOS_08.csv) e [lacunas por módulo](DIVERSIDADE_08.csv) · cada caso, arquivo, linha, habilidade, família, alertas e revisão externa.
- [Autoria e revisão](AUTORIA_08.md) · exemplo completo, critérios e prioridades para ampliação.
- [Referências consultadas](FONTES_08.md) · legislação, textos históricos, limites e roteiro de conferência.

## O que muda para o estudante

A tela inicial da prova avisa sobre o compartilhamento de situações. No perfil médio, em D46.M01, a questão 13 de A pede distinguir eficiência de eficácia e efetividade usando uma oficina que faz mais reparos na mesma jornada. A questão seguinte volta a cobrar um conjunto de casos. A navegação preserva o mapa, as marcações, a leitura em voz, a pausa e o rascunho. Depois da entrega, a pessoa pode comparar cada opção com o respectivo motivo, ouvir a correção e revisar a parte da aula mesmo quando acertou. Em Certo ou Errado, a revisão permite conferir ambos os julgamentos e a solução de origem.

| Tela a 390 px | Antes | Depois |
| --- | --- | --- |
| Questão 13 | [0.7](visual08/questao-07.jpg) | [0.8](visual08/questao-08.jpg) |
| Correção expandida | [0.7](visual08/revisao-07.jpg) | [0.8](visual08/revisao-08.jpg) |

As imagens usam dados sintéticos. Para refazê-las, execute `python tests/comparativo08.py caminho/para/versao07.html docs/visual08`. A ordem das opções pode mudar.

## Verificação pedagógica e técnica

- Os testes percorrem 359 módulos × cinco escolaridades × três formatos × duas formas, 10.770 provas. Testam 15/20 e 23/30 abaixo do corte e 16/20 e 24/30 no corte. Continuam valendo brancos, anulações, idempotência e a exigência de quatro acertos nas cinco tarefas críticas de Numeração. O estudo livre permite acesso antecipado sem conceder aprovação.
- Os testes do lote conferem quatro partes distintas por módulo, seis sementes em três formatos por caso, correspondência entre alternativas e comentários, esgotamento de A e B e reprodução de A da versão anterior seguida por B da atual. Há 116 verificações independentes de respostas quantitativas. A comparação com a versão anterior exige igualdade nas posições preservadas.
- A compilação recusa lacunas, IDs repetidos, opções iguais, comentários ausentes e enunciados que só trocam algarismos. A auditoria procura coincidência textual com as reservas anteriores, exemplos disponíveis, cartões, simulados e amostras do banco clássico, treino e recuperação. A busca não garante ineditismo em acervos externos nem detecta toda paráfrase. Os itens são autorais genéricos. Os padrões de cobrança orientam a construção dos casos e distratores. Não há equivalência demonstrada com uma organizadora específica.
- Na triagem dos casos novos, 12 comandos terminam sem interrogação, inclusive imperativos de completar, e 16 usam termos de ênfase ou exceção. A leitura dos alertas motivou ajustes em D12.M04 B L3 e D60.M12 A L2. Os sinais ficaram visíveis para revisão. A conferência legada continua separada e reproduz 16.172 linhas sinalizadas na edição 0.7. Uma marcação lexical exige análise e pode ser legítima.

## Reproduzir os testes

Use Node 24.24.0, Playwright para Python 1.62.0, Chromium 149.0.7827.0 e axe-core 4.14.1 para comparar com esta rodada. Veja os comandos e variáveis no [README](../README.md). Execute `npm test`, `npm run coverage`, as cinco conferências com `--check`, `npm run build`, `npm run rehearsal` e `git diff --check`. O teste de desempenho exige servidor local ativo. As saídas salvas omitem caminhos locais e o aviso de configuração do npm.

Em cada modo, HTML autônomo e servidor local, foram 11 roteiros de navegador e seis restaurações, 34 execuções aprovadas. Para testar a importação, use `python tests/compatibilidade.py versao.html offline` e repita com `servidor` para cada versão de 0.3 a 0.8. O primeiro teste visual esperava uma questão composta na posição que passou a ter um caso independente. O roteiro atualizado testa as duas apresentações consecutivas. A bateria completa foi reexecutada com êxito.

O axe não sinalizou violações em 79 verificações por modo, 45 gerais, 9 visuais, 8 de escrita, 7 de navegação, 4 de estudo e 6 de reserva. O lote novo verifica a resposta pelo teclado a 320 px, o recarregamento, a correção, o vínculo da aula e a passagem para B nos três formatos. A regressão também exercita ampliação a 200%, contraste, foco e larguras até 1.440 px. Leitores de tela reais, compreensão e fadiga com estudantes precisam de homologação.

A restauração reconstituiu 359 tentativas com 10.770 itens, em 1.130.249 bytes. A serialização levou 26 ms e a leitura, reconstrução e comparação levaram 576 ms. A seleção ganha uma versão de origem. Um estudante com A já concluído continua em B e quem concluiu ambos continua no banco clássico. Nenhuma tentativa foi reiniciada. Exporte o progresso antes de trocar de arquivo ou servidor. O armazenamento permanece local. A interface resguarda respostas durante a prova, mas o HTML contém o banco e não oferece sigilo contra inspeção do código.

## Desempenho local

Mediana e p95 em milissegundos, com um aquecimento e dez medições por modo. O p95 corresponde ao maior tempo observado com essa amostra. A base foi executada novamente nesta rodada. Os tempos dependem da máquina e da carga. A memória apresentada pelo Chromium é aproximada.

| Ação | 0.7 arquivo | 0.8 arquivo | 0.7 servidor | 0.8 servidor |
| --- | ---: | ---: | ---: | ---: |
| Abrir | 219,5 / 227,3 | 277,45 / 435,6 | 208,9 / 324,8 | 166,7 / 209,1 |
| Mudar parte | 11,5 / 16 | 12,3 / 21,5 | 11,35 / 12,9 | 11,2 / 13,7 |
| Buscar crase | 17,95 / 21,1 | 19,15 / 40,3 | 18,2 / 20,9 | 22,95 / 26,9 |
| Próximo item | 6,6 / 15,2 | 9,25 / 21,4 | 7,0 / 13,5 | 7,4 / 15,4 |
| Entregar | 20,75 / 27,8 | 24,75 / 144,4 | 22,85 / 27,6 | 22,5 / 149,4 |
| Restaurar | 177,7 / 193,3 | 227,5 / 348,3 | 163,25 / 227,3 | 138,3 / 240,5 |
| Escrita | 3,45 / 4,6 | 4,2 / 5,5 | 4,05 / 56,1 | 3,65 / 9,2 |

O HTML cresceu 17,6%. No arquivo local, a abertura mediana passou de 219,5 para 277,45 ms e a memória informada de 14,3 para 17,1 MB. Houve picos de tempo de entrega nos dois modos. Convém repetir em celulares modestos e medir a montagem da correção antes de aumentar novamente o pacote. Duas compilações produziram o mesmo SHA-256.

```text
5d8ce56f7e626842e329379653ff0c0297dec07e11ce743c3fd01be2d835fccd
```

## Critérios de aceite desta rodada

| Critério | Resultado | Evidência ou pendência |
| --- | --- | --- |
| G0 Preservação | PASS | IDs, posições mantidas e histórico reproduzível. |
| G1 Acesso | PASS | Acesso livre e por edital preservado, sem crédito automático. |
| G2 Domínio | PASS | Fronteiras de 80%, brancos, anulações e critérios críticos. |
| G3 Conteúdo | PARCIAL | Quatro partes por módulo no lote. Permanece a ampliação dos demais objetivos. |
| G4 Exemplos | PENDENTE | Os exemplos da base foram preservados. Não houve revisão pedagógica integral. |
| G5 Direito | PARCIAL | Fontes por tema e consultas pontuais. Falta validação por questão e edital. |
| G6 Bancas | PARCIAL | Formatos e 32 perfis preservados. Calibração específica pendente. |
| G7 Enunciados | PARCIAL | Triagem e recálculos aprovados. Unicidade semântica aguarda docentes. |
| G8 Feedback | PASS no lote | Cinco justificativas por questão nova. Falta revisar o legado integral. |
| G9 Reservas | PARCIAL | Todos os módulos-alvo receberam casos individuais. Diversidade ainda abaixo da meta. |
| G10 Simulados e G11 Escrita | PASS na regressão | Bancos e fluxos existentes preservados. Sem expansão nesta rodada. |
| G12 Experiência | PASS no escopo | Questão, retomada, revisão e retorno à aula. |
| G13 Acessibilidade | PARCIAL | Testes automatizados aprovados. Faltam leitores de tela e usuários reais. |
| G14 Persistência | PASS | Cópias de seis versões nos dois modos. |
| G15 Desempenho | MEDIDO | Aumento de tamanho e tempos documentados. |
| G16 Segurança | PASS na regressão | Importações inválidas e conteúdo hostil cobertos pelos testes existentes. |
| G17 Homologação | PENDENTE | Revisão docente, tecnologia assistiva e calibração com estudantes. |
| G18 Transparência | PASS no escopo | Inventários, registros, comparativo visual e limitações disponíveis. |

Os demais objetivos do projeto integral, como novos recortes de tribunais, ampliação dos simulados, reescrita de aulas e revisão sistemática do acervo anterior, seguem fora deste lote de questões de passagem. Não houve publicação em hospedagem.
