# Operação do Aprova

## Conferência da 0.9.1

Execute `npm run coverage` e `node scripts/audit091.mjs --check`, além das verificações históricas. Para alterar o acervo consulte [Autoria](AUTORIA_091.md). A edição com 940 itens de simulado combina o catálogo gerado e os 30 itens adicionais. `reports/coverage091.json` registra os totais ativos. As auditorias anteriores preservam os recortes de cada edição.

Com a variável `AXE_PATH` e Chromium configurados conforme o README, execute `feedback091.py`, `skills091.py`, `tribunais091.py` e `stats091.py` na pasta `tests`, primeiro com `offline` e depois com `servidor` na porta 4173. Para a comparação use `python tests/comparativo091.py caminho/0.9.0.html docs/visual091`. Registre tamanhos, hashes, erros e limitações. A abertura de uma PR não executa a publicação. Separe a revisão de conteúdo e o ensaio de recuo da eventual decisão de produção.

## Produzir e validar a versão

Use Node.js 20 ou superior. A geração do aplicativo não requer instalação de dependências JavaScript. Rode os comandos na raiz.

```sh
npm test
npm run coverage
node scripts/coverage.mjs --check
npm run rehearsal
npm run build
git diff --check
npm start
```

O servidor atende por padrão em [127.0.0.1:4173](http://127.0.0.1:4173/). O pacote `Aprova_Concursos.html` pode ser aberto em um navegador com JavaScript. Os arquivos gerados ficam fora do Git. Uma mudança inesperada nos inventários após `npm run coverage` requer inspeção. O ensaio de histórico mede uma sessão sintética grande, sem ler o armazenamento do navegador.

Em outra sessão, use Python com Playwright, Chromium e uma cópia local do axe-core. `CHROMIUM_PATH` pode apontar para o executável. `AXE_PATH` deve apontar para o arquivo `axe.min.js`. Os testes criam contextos descartáveis.

```sh
for suite in navegacao acessibilidade aprofundamento autonomia
do
  python3 "tests/$suite.py" offline
  python3 "tests/$suite.py" servidor
done
python3 tests/axe.py
python3 tests/compatibilidade.py "$HTML_ANTERIOR"
```

Para testar cada migração, use em `HTML_ANTERIOR` o caminho da cópia anterior confiável, construída em uma árvore separada. O roteiro começa com dados sintéticos. Repita com as duas versões anteriores. Consulte [migração](DATA_MIGRATION.md) para a restauração de progresso.

## Entrega, hospedagem e recuo

A entrega de 0.6.0 consiste no código revisável e no build local. Não há publicação automática, credenciais de hosting ou configuração de projeto de nuvem neste lote. Uma eventual publicação requer escolha explícita do projeto e autorização de destino. Prepare uma pasta isolada contendo somente o HTML final como `index.html`. Inspecione as licenças embutidas e compare os bytes. Nunca use a raiz do repositório como pasta pública.

Em uma prévia autorizada, verifique cabeçalhos, rotas por fragmento, ausência de recursos obrigatórios externos, atualização do cache e armazenamento por origem. Faça o percurso de prova, cartões, restauração e contraste com dados sintéticos. Registre identificador de versão, hash, URL, data e responsável. Em falha, recupere o build anterior na origem autorizada e confira o histórico separadamente. Preserve uma cópia do progresso antes de qualquer tentativa de retorno.

## Lista de revisão da PR

- Conferir a base, o diff e a igualdade da árvore enviada com o índice validado.
- Comparar inventários, novos IDs, referências e chaves. Delimitar quais casos exigem revisão humana.
- Registrar ambiente, suítes, erros observados, medidas e roteiros de teste. Conferir a restauração de cópias anteriores.
- Revisar interface por teclado, largura pequena e ampliação. Separar o resultado da ferramenta automática da homologação assistiva.
- Confirmar escopo de publicação, arquivos excluídos e procedimento de recuo. Deixar a decisão de integração para a pessoa responsável.
