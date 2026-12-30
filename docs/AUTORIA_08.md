# Como revisar uma questão da reserva 0.8

Comece pelo [registro de casos](CASOS_08.csv). Filtre o módulo ou uma das 28 sinalizações de linguagem. A coluna `fonte` aponta para um arquivo em [content/provas](../content/provas) e para a linha do item. O identificador é estável na edição, mesmo se o candidato usar outro formato. Uma família combina módulo, parte da aula e operação. Essa chave ajuda a rastrear cobertura, mas não prova distância semântica entre problemas.

## Um exemplo completo

Em D46.M01, caderno A, L3, a oficina passou de 40 para 50 reparos por dia, mantendo equipe, jornada e qualidade. O problema pede para avaliar a relação entre produção e recursos. Três passos ajudam a resolver.

1. Identifique o que ficou constante. A oficina usou a mesma equipe pelo mesmo tempo e manteve a qualidade.
2. Compare a produção por jornada. O aumento foi de 10 reparos para uma base de 40. Dividir 10 por 40 dá 0,25, equivalente a 25%. É possível responder apenas reconhecendo o aumento, sem calcular a porcentagem.
3. Dê nome à relação. Produzir mais por unidade de recurso evidencia eficiência. A questão não informa uma meta, uma mudança na vida dos usuários, o preço de compra ou uma pesquisa de opinião.

| Opção | O que justificaria marcar essa resposta |
| --- | --- |
| Eficiência | Houve ganho de produção por jornada com os mesmos recursos. É a única conclusão sustentada. |
| Eficácia | Seria preciso comparar produção e meta. Ela poderia ser de 45 ou de 60 reparos. O resultado de 50 teria sentidos diferentes. |
| Efetividade | Seria preciso evidenciar um efeito para o público, como menos tempo de espera. |
| Economicidade na compra | Seriam necessários preços de aquisição para condições comparáveis de qualidade e quantidade. |
| Satisfação do usuário | O volume de reparos não mede a opinião de quem usou o serviço. |

Uma pista de leitura é perguntar “comparado com o quê?”. Recurso, meta e impacto levam a conceitos diferentes. A expressão “mais reparos” sozinha não distingue os três. Esse cuidado ajuda em exercícios de múltipla escolha e em julgamentos de uma proposta isolada.

No mesmo módulo, A/L2 trata de vagas em relação a uma meta. B/L2 relaciona compras, catalogação e empréstimos. B/L3 trata da adequação da estrutura ao ambiente. As soluções não dependem de acertar uma questão anterior. A comparação dos quatro casos fica no material de autoria, fora das aulas e do treino.

## Arquivo e correção

| Origem | Disciplinas | Módulos | L2 | L3 |
| --- | --- | ---: | ---: | ---: |
| linguagem | D01–D16 | 80 | 160 | 160 |
| mundo | D17–D36 | 110 | 220 | 220 |
| direito | D37–D45 | 64 | 128 | 128 |
| gestao | D46–D60 | 92 | 184 | 184 |
| Total | | 346 | 692 | 692 |

O sufixo `08base.itens` seleciona L2 e `08.itens` seleciona L3. A codificação é UTF-8. Cada linha tem nove campos nesta ordem.

```text
módulo.caderno|parte|enunciado|resposta|resolução|opção~motivo|opção~motivo|opção~motivo|opção~motivo
```

A parte é um número de 1 a 5. Os quatro casos de um módulo usam quatro partes diferentes. Cada questão deve ser resolvível só com o próprio comando, inclusive quando a tela exibe uma única resposta proposta. Dê a unidade, as condições de contorno e a regra de arredondamento se forem necessárias. Evite referências a letras, posições ou alternativas vizinhas. Não use separadores dentro dos campos.

A chave fica na primeira posição no arquivo de autoria. O motor embaralha e conserva a relação entre texto, explicação e identificador. Com quatro opções há três distratores. Em Certo ou Errado a plataforma escolhe uma proposta, apresenta o julgamento e explica o erro ou a validade na revisão. As adaptações não aumentam a contagem de questões.

## Roteiro para a revisão independente

1. Resolva sem ler a chave. Registre a resposta, hipóteses e, quando aplicável, fonte, artigo, redação e data de corte.
2. Procure uma segunda solução defensável. Refaça cálculos com unidade, fração e porcentagem. Examine qualificadores como “sempre” e “exceto”. Verifique se a questão continua determinada sem ver distratores.
3. Confirme o retorno à parte da aula. Uma explicação útil deve mostrar qual dado foi esquecido e como corrigir o raciocínio. Teste a leitura por voz, a ordem de foco, o texto ampliado e o contraste.
4. Verifique proximidade com itens de treino e com o outro caderno. A auditoria lexical elimina repetições simples. Uma paráfrase que cobre exatamente a mesma decisão ainda pode passar.
5. Registre revisor, data, parecer, origem e risco. Em caso de defeito após distribuição, preserve o item histórico e versione a seleção e a correção. Mudar o enunciado ou a chave sob o mesmo ID pode impedir a restauração. Teste o backup da versão afetada antes de liberar uma nova edição.
6. Rode `npm test`, `npm run coverage`, `node scripts/audit08.mjs --check`, `npm run rehearsal` e `npm run build`. Confira a experiência conforme o [roteiro de execução](EXECUCAO_08.md).

## Prioridade de ampliação

Use [DIVERSIDADE_08.csv](DIVERSIDADE_08.csv) para escolher os próximos módulos. Comece pelos casos sinalizados, pelos módulos que concentram dúvidas e pelas habilidades ainda sem caso individual. Escreva novas situações para as posições compostas da matriz mais curta e verifique também as matrizes maiores. A coluna de lacuna mede quantos contextos adicionais seriam necessários por caderno se os cinco recorrentes continuarem presentes. Recalcule após cada substituição. Os 13 módulos com outro banco ficam sem valor nessa coluna e precisam de avaliação própria.
