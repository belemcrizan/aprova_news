# Apostilas do Aprova · 0.9.4

## Resposta a quem usa a plataforma

Vocês apontaram que algumas aulas pareciam resumos, faltavam exemplos e era difícil saber se um capítulo atendia ao edital. Esta edição reúne a leitura por matéria, permite buscar uma seção específica e acrescenta explicações, comparações e exercícios comentados em tópicos selecionados.

**A cobertura continua parcial.** Na abertura de cada capítulo, confira se há tópicos com aprofundamento novo ou se o capítulo reúne conteúdo da base reorganizado. Mesmo nos capítulos ampliados, pode faltar uma condição, uma exceção ou parte do programa. A revisão independente e a validação com voluntários desta edição ainda estão pendentes.

## Um percurso de estudo

1. Em **Matérias**, abra **Buscar nas apostilas**. Procure `D08.M07.T01` ou “porcentagem” e abra **A base de comparação em porcentagens e proporções**. Se houver um plano ativo, experimente o filtro **Só meu edital**. Limpe os filtros para pesquisar no restante do acervo.
2. Em **Apostila completa**, abra **Correspondências com editais** no início do tópico. Para o cargo de vigia de Flores de Goiás, por exemplo, compare o item 5 de Matemática do Anexo IV com a explicação sobre taxas percentuais. Confira também as retificações do documento oficial.
3. No **Sumário**, escolha **Atualizações sucessivas e operação inversa**. Antes da resolução, identifique sobre qual valor incide cada taxa. Se um preço de R$ 100 sobe 10%, passa a R$ 110. Uma queda de 10% sobre R$ 110 retira R$ 11. O resultado é R$ 99. A primeira taxa incidiu sobre R$ 100 e a segunda sobre R$ 110.
4. No fim do aprofundamento, responda à questão de estudo e use **Conferir resposta**. Leia o motivo de cada alternativa. Para rever a escolha, use **Tentar novamente**.

| Forma de leitura | Quando usar | Como prosseguir |
| --- | --- | --- |
| Apostila completa | Acompanhar a explicação em sequência | Role a página ou escolha outro título no sumário. |
| Estudo guiado | Concentrar a atenção em uma seção | Use **Anterior** e **Próxima** ou salte pelo sumário. |
| Revisão rápida | Recuperar uma ideia já estudada | Use **Aprofundar este ponto** para abrir a explicação completa. |

**Visitar uma seção e responder à questão de estudo são atividades sem nota.** É possível consultar outros capítulos livremente. O domínio na prova de passagem exige ao menos 80% de acertos nos itens válidos e o atendimento aos critérios críticos aplicáveis. A oficina de escrita tem critérios próprios. Durante uma prova independente, a consulta à apostila fica bloqueada. Converter a prova em prática com consulta é irreversível para aquela tentativa e impede a aprovação por ela.

## Ajustes e acessibilidade

No celular, abra **Sumário** para encontrar as ferramentas do capítulo. Em **Ajustar leitura**, confira a prévia e escolha **Aplicar ajustes**. Experimente uma mudança por vez, sem precisar declarar diagnóstico.

- Para ampliar o texto, escolha o tamanho até 200%. Experimente a letra alternativa, os controles de espaçamento, o alto contraste e o tema escuro.
- Para reduzir distrações, experimente **Modo foco** e **Estudo guiado**. O primeiro recolhe o menu lateral. O segundo muda a apresentação do capítulo.
- Nos gráficos de barras, abra **Valores em tabela** para comparar casos e unidades. **Preferir texto e tabelas** abre os dados no lugar das barras.
- Pelo teclado, use Tab e Shift + Tab para navegar. Use Enter para abrir links e as setas para escolher uma alternativa no grupo de opções.
- **Ouvir** usa uma voz local em português, se disponível. Ajuste **Ritmo da voz** nas preferências. **Parar leitura** interrompe a fala. Sem voz instalada, o texto permanece disponível.

Para desfazer ajustes, selecione **Restaurar padrão** e depois **Confirmar ajustes**. Fechar a janela antes da confirmação mantém as preferências anteriores.

## Retomada, privacidade e impressão

Use **Marcar seção** e depois **Minhas marcações** na busca. Em **Início**, **Continuar na apostila** reabre a última seção visitada. Registre dúvidas em **Anotar ou registrar uma dúvida** e reveja as notas em **Meu caderno**.

Se você recebeu o arquivo `Aprova_Concursos.html`, abra-o no navegador para estudar o material incorporado sem conexão. Links de fontes e editais externos exigem internet.

Os dados ficam no navegador. Antes de trocar de aparelho, navegador ou arquivo, abra **Preferências**, procure **Dados locais** e selecione **Exportar**. Guarde a cópia em local privado. **Restaurar** substitui o histórico local após confirmação. Se surgir o aviso de gravação suspensa, exporte antes de sair.

Para estudar em papel, abra **Imprimir ou salvar PDF** no sumário. A impressão inclui o capítulo inteiro, mesmo no estudo guiado. As notas pessoais e o gabarito comentado são opcionais. Selecione **Imprimir capítulo**, confira a prévia e escolha a impressora ou **Salvar como PDF** no navegador, quando disponível. Prefira o HTML para navegação assistida. A acessibilidade do PDF depende do navegador e ainda requer verificação.

**Encontrou um problema?** Abra **Registrar uma errata**, confira o código da seção e descreva o trecho, a dificuldade e a fonte, se houver. Evite dados pessoais. **Baixar registro local** gera um arquivo no aparelho. Não há envio automático.

## Manutenção editorial

1. Localize o objetivo em [Tópicos](TOPICOS_094.csv) e o contexto em [Capítulos](CAPITULOS_094.csv). Confira a prioridade, o conteúdo de base e as pendências. Verifique cargo, versão e localizador em [Editais](EDITAIS_094.csv). Registre o limite real de cada vínculo em `src/maps094.js` quando aplicável.
2. Revise as [fontes](FONTES_094.csv) na publicação original. Confira vigência, retificações, data e direito de uso. Escreva em linguagem própria no arquivo correspondente de `src/books*094.js`. Mantenha um registro por identificador de tópico.
3. Preserve a ordem das [seções](SECOES_094.csv) e [partes](PARTES_094.csv) existentes. Os códigos como `.L03` e `.P02` dependem da posição. Inserir ou reordenar trechos exige planejar a migração das notas, marcações, erratas e retomadas.
4. Explique a regra, suas condições e um caso limite. Confira os [exemplos](EXEMPLOS_094.csv) por um segundo caminho. Resolva a questão sem consultar a chave e justifique cada alternativa. Compare o raciocínio com os itens reservados à prova para evitar antecipar a solução.
5. Confira unidades, rótulos, contraste e equivalência textual dos [recursos visuais](VISUAIS_094.csv). Para séries em `src/panels094.js`, compare cada barra com a tabela e a interpretação escrita.
6. Execute `node scripts/audit094.mjs` para atualizar os inventários. Confira as mudanças e rode `node scripts/audit094.mjs --check` e `npm test`. Registre versão, parecer técnico e didático, revisão de acessibilidade e pendências separadamente. A auditoria automática examina a estrutura e sinaliza lacunas. A suficiência do conteúdo exige leitura independente.

## Protocolo com voluntários · execução pendente

Convide pessoas de diferentes escolaridades e experiências, incluindo quem usa tecnologias assistivas. Ofereça formatos acessíveis, consentimento informado, pausas e retirada livre. Use perfis de teste. Dispense comprovação de condições, diagnósticos e dados identificáveis. Combine antes o que será registrado, por quanto tempo e como retirar a autorização.

1. Peça que a pessoa encontre um item de edital sem orientação inicial, abra a teoria e indique uma lacuna ou dúvida sobre a fonte.
2. Peça uma explicação com palavras próprias, uma condição de aplicação e a interpretação de uma figura ou de seu equivalente textual. Pergunte “Qual trecho precisou reler e por quê?”.
3. Apresente um problema novo sem gabarito. Registre o raciocínio. Após revisar um erro em **Estudo reverso**, proponha outro caso com o mesmo princípio e dados diferentes.
4. Peça que alterne os modos, ajuste o texto, marque uma passagem, consulte outro capítulo e retome o primeiro. Verifique foco, ordem de leitura, tabelas e controles com o dispositivo e os recursos que a pessoa prefere.
5. Proponha um simulado curto. Observe o uso do mapa, a retomada quando permitida e a abertura da análise final. Pergunte “O que faltou para entender a correção?”.
6. Para comparar edições, use o mesmo objetivo com itens paralelos e alterne a ordem das versões. Uma etapa posterior de retenção exige consentimento e registro do intervalo.

Registre as tarefas concluídas sem ajuda, intervenções, interrupções, barreiras e compreensão demonstrada. Meça o tempo de localização separadamente da leitura. Relate os denominadores e limites da amostra. Não generalize preferências individuais.

Para cada falha, anote seção, versão, gravidade, passos de reprodução, evidência anônima, correção e reteste. Uma barreira crítica de acessibilidade impede a homologação do trecho afetado. Encerre o registro somente após verificar a correção e comunique o que mudou e o que continua pendente.
