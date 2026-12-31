# Operação do Aprova

## Validação da edição 0.9.4

Abra a raiz que contém `package.json` no VS Code. Use Node.js 20 ou superior e npm. Para testar uma PR sem tocar na cópia em uso, use outro diretório ou um worktree limpo. Se o terminal estiver fora do repositório, confirme o caminho antes de executar os comandos.

```sh
git status --short
git rev-parse HEAD
node -p "require('./package.json').version"
npm test
npm run coverage
node scripts/coverage.mjs --check
node scripts/inventory.mjs --check
node scripts/essayInventory.mjs --check
node scripts/audit07.mjs --full --check
node scripts/audit08.mjs --check
node scripts/audit09.mjs --check
node scripts/audit091.mjs --check
node scripts/audit092.mjs --check
node scripts/examples092.mjs --check
node scripts/audit093.mjs --check
node scripts/audit094.mjs --check
npm run rehearsal
npm run build
npm start
```

Confirme `0.9.4` e pare no primeiro erro. Use [localhost](http://127.0.0.1:4173/) ou abra `Aprova_Concursos.html`. O rodapé indica a edição. Verifique também `#biblioteca`, `#apostila/D08.M07.T01`, `#materias`, `#laboratorios/D08.M04.T01` e `#quadro/D42.M05.T01`. O HTML autocontido e o servidor possuem áreas de armazenamento independentes. Para verificar o inventário que já está no Git, execute os comandos `--check` após `npm test` e antes de regenerar a cobertura, ou confirme `git diff --exit-code` para os relatórios gerados.

### Navegador e restauração

No segundo terminal use Python com Playwright, Chromium, axe-core e `pdftotext` do Poppler disponíveis localmente. Indique o executável em `CHROMIUM_PATH` e o caminho do `axe.min.js` em `AXE_PATH` conforme o README. A matriz abaixo usa shell Bash. Em PowerShell, execute os mesmos arquivos um de cada vez com os argumentos indicados. Testes com cópias antigas usam arquivos independentes e perfis de teste.

```bash
set -eu
for modo in offline servidor; do
  for roteiro in navegacao provas06 visual acessibilidade autonomia aprofundamento axe \
    escrita07 experiencia07 estudo07 reservas08 simulados09 reverso09 tribunais09 \
    feedback091 skills091 tribunais091 stats091 simulados092 reverse092 skills092 \
    school092 tribunais092 percursos092 visual093 labs093 quadros093 reader094 edition094; do
    python "tests/$roteiro.py" "$modo"
  done
done
python tests/desempenho07.py
```

O roteiro `tests/compatibilidade.py` recebe o HTML de origem e o modo de destino. Exemplo com a compilação atual e outra anterior em diretório separado.

```bash
python tests/compatibilidade.py Aprova_Concursos.html offline
python tests/compatibilidade.py ../versoes/aprova091.html servidor
```

Na conferência da edição foram usados artefatos de 0.3.0, 0.4.0, 0.5.0, 0.6.0, 0.7.0, 0.8.0, 0.9.0, 0.9.1, 0.9.2, 0.9.3 e 0.9.4 em ambos os modos. Esses HTMLs históricos não entram no Git. Compile cada versão em seu próprio diretório se precisar recriar o cenário. Não use um perfil pessoal ou um backup real nos testes.

Para medir o custo do catálogo e conferir as telas, use um arquivo da versão anterior em outro diretório. Salve os resultados de uma nova rodada fora dos relatórios históricos.

```sh
python tests/performance093.py ../versoes/aprova093.html
python tests/performance094.py
python tests/comparativo094.py ../versoes/aprova093.html ../comparativo-local
```

### Firebase Hosting e retorno de versão

O artefato validado desta edição mede 7.095.821 bytes. SHA-256 `0d8a337cf641f3870120bd83d1c636a2e0eeee1505a7933d4799f02e93a10b2b`. As figuras e fontes já estão incorporadas. Não envie a pasta de capturas, relatórios ou dados de teste. Teste por HTTP local antes de abrir uma prévia remota.

A PR não publica o aplicativo. A configuração de Hosting do operador não foi incorporada. Para uma publicação posterior autorizada, confirme a conta e o projeto `aprova-news`. Faça uma cópia do release vigente e registre seu commit e o ID da publicação. Na raiz configurada, confira `firebase.json`, as regras de reescrita para `/index.html`, o diretório público real, os arquivos incluídos e o alias ativo. Se o diretório for diferente de `public`, adapte a cópia ao destino já configurado. Não substitua uma configuração existente.

```bash
firebase projects:list
firebase use
cat firebase.json
mkdir -p public
cp Aprova_Concursos.html public/index.html
cmp Aprova_Concursos.html public/index.html
sha256sum public/index.html
find public -type f
```

Evite incluir arquivos particulares, backups ou configurações no diretório público. Em Windows, use `Get-FileHash public/index.html -Algorithm SHA256` para conferir a cópia. Com autorização específica, o comando para um canal de teste é `firebase hosting:channel:deploy avaliacao-094 --project aprova-news`. Confira no endereço retornado o hash ou versão do guia, a navegação por fragmento, o carregamento sem login e os fluxos de prova, caderno e restauração.

Apenas após aprovação de publicação em produção, o comando de Hosting é `firebase deploy --only hosting --project aprova-news`. Confira na saída o projeto e a URL reais, recarregue em outro perfil e registre a versão entregue. Não há implantação ou URL de produção validada neste lote.

Se houver regressão, interrompa a divulgação e use a opção de retorno ao release verificado anterior no histórico do Hosting. Se necessário, reconstrua o commit anterior em outra pasta e valide novamente antes de republicar. Para preservar os estudos já realizados, guarde antes as cópias 0.9.3 e 0.9.4 e veja [migração](DATA_MIGRATION.md). Retornar o HTML não converte o formato de dados de quem já estudou.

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
