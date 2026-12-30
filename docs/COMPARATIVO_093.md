# Comparação visual entre 0.9.2 e 0.9.3

As 32 capturas mostram o aplicativo em Chromium com os arquivos HTML locais e a rede desativada. Cada versão usa um perfil temporário novo. O roteiro reproduz a mesma sequência de ações em dez pares de telas e detalha doze recursos da nova versão.

## Antes e depois

| Fluxo observado | 0.9.2 | 0.9.3 | O que conferir |
| --- | --- | --- | --- |
| Início | [Anterior](visual093/inicio-092.jpg) | [Atual](visual093/inicio-093.jpg) | Acesso ao estudo e orientação pelas matérias |
| Editais e fontes | [Anterior](visual093/fontes-092.jpg) | [Atual](visual093/fontes-093.jpg) | Nomes e atalhos para conferir as referências |
| Catálogo | [Anterior](visual093/catalogo-092.jpg) | [Atual](visual093/catalogo-093.jpg) | Primeiro eixo, identificação das matérias e títulos fora das capas |
| Catálogo estreito | [Anterior](visual093/catalogo-movel-092.jpg) | [Atual](visual093/catalogo-movel-093.jpg) | Leitura e organização dos cartões em uma coluna |
| Matemática fundamental | [Anterior](visual093/matematica-092.jpg) | [Atual](visual093/matematica-093.jpg) | Identidade de D08, objetivo e começo da trilha |
| Porcentagem | [Anterior](visual093/porcentagem-092.jpg) | [Atual](visual093/porcentagem-093.jpg) | Mesmos valores e etapas, agora com comparação das bases |
| Simulados | [Anterior](visual093/simulados-092.jpg) | [Atual](visual093/simulados-093.jpg) | Escolha da modalidade e ajustes antes de responder |
| Estudo reverso | [Anterior](visual093/reverso-092.jpg) | [Atual](visual093/reverso-093.jpg) | Primeiro contato com o problema de D08.M07 |
| TJSP de 2025 | [Anterior](visual093/tribunal-092.jpg) | [Atual](visual093/tribunal-093.jpg) | Identificação do recorte de treino |
| Correção de treino | [Anterior](visual093/correcao-092.jpg) | [Atual](visual093/correcao-093.jpg) | Diferença entre sentença e acórdão depois de confirmar a escolha |

No laboratório de porcentagem, a primeira taxa de 20% incide sobre R$ 10.000,00. A segunda incide sobre R$ 12.000,00. O roteiro confere a presença do saldo de R$ 9.600,00 nas duas versões.

No treino autoral de tribunal, o roteiro pula a primeira questão e marca **Sentença** na segunda. Antes de conferir, verifica a ausência da correção. Após a confirmação, registra o comentário com a referência a **Acórdão**. O exercício usa uma resposta sintética e não certifica uma nota de domínio.

## Amostra da nova versão

Confira também a [comparação aberta na devolutiva](visual093/apoio-093.jpg) e os [ajustes de imagens](visual093/preferencias-093.jpg).

O [menu lateral](visual093/menu-093.jpg) mantém 14 opções com rótulo. As figuras para estudo são apresentadas dentro de seu contexto e podem ser conferidas pelas rotas abaixo.

| Exemplo | Rota | O que explorar |
| --- | --- | --- |
| [Português](visual093/portugues-093.jpg) | `#quadro/D01.M14.T02` | O papel da vírgula na orientação dada a Lia |
| [Direito](visual093/direito-093.jpg) | `#quadro/D42.M05.T01` | Autor, efeito do pronunciamento e referência ao CPC |
| [Física](visual093/fisica-093.jpg) | `#quadro/D18.M02.T01` | Diferença entre posição e distância percorrida |
| [Lógica](visual093/logica-093.jpg) | `#quadro/D10.M02.T04` | Quatro combinações possíveis para uma implicação |
| [Estatística](visual093/estatistica-093.jpg) | `#quadro/D14.M03.T01` | Média, mediana e moda de tempos fictícios |
| [Administração](visual093/administracao-093.jpg) | `#quadro/D46.M02.T01` | Função de cada decisão na abertura de um balcão |
| [Frações](visual093/fracoes-093.jpg) | `#laboratorios/D08.M04.T01` | Partes iguais e equivalência com o mesmo inteiro |
| [Texto e tabela](visual093/texto-093.jpg) | `#quadro/D42.M05.T01` | Mesmo conteúdo jurídico com a preferência textual |
| [Contraste e texto ampliado](visual093/contraste-093.jpg) | `#quadro/D01.M14.T02` | Cartões com contraste e texto a 200% pela opção de leitura |

## Como reproduzir

Na raiz do projeto, use um HTML da versão anterior gerado separadamente. Com Python, Playwright e Chromium disponíveis, execute os comandos. Se necessário, indique o executável em `CHROMIUM_PATH`.

```sh
npm run build
python3 tests/comparativo093.py /caminho/para/aprova092.html docs/visual093
```

O roteiro usa janelas de 1.440 × 1.000 e 390 × 844 pixels, escala de dispositivo 1 e movimento reduzido. Ele espera as fontes e imagens visíveis, verifica o ajuste horizontal da página e limita cada JPEG a 180.000 bytes. Os recortes de componente respeitam a altura do conteúdo. A amostra móvel usa uma janela estreita de navegador. Compatibilidade com equipamentos físicos e compreensão das figuras por estudantes exigem avaliações separadas.
