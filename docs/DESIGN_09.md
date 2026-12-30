# Percursos e comparação visual

A escolha principal começa pela atividade que a pessoa quer realizar. A navegação lateral e as rotas antigas continuam disponíveis. A tela inicial oferece atalhos para aprender, começar por uma questão, montar uma sessão e consultar tribunais. Quando há progresso, a próxima ação depende do estado local.

## Comparação no navegador

Cada link abre a captura original. O roteiro usa um perfil vazio, consulta “crase” e abre a aula D37.M01. A captura dessa aula na 0.9 mostra a seção nova expandida. A tabela compara estados de uso, sem inferir melhoria de compreensão a partir de imagens.

| Tarefa | 0.8 | 0.9 | Ponto a verificar |
| --- | --- | --- | --- |
| Escolher por onde começar | [Início](visual09/inicio-08.jpg) | [Início](visual09/inicio-09.jpg) | Acesso direto às quatro ações e indicação da continuidade |
| Encontrar crase | [Busca](visual09/materias-08.jpg) | [Busca](visual09/materias-09.jpg) | Mesmo caminho para o assunto e preservação de filtros |
| Ler uma explicação | [Aula](visual09/aula-08.jpg) | [Aula](visual09/aula-09.jpg) | Abrir o conceito, separar etapas e retomar a aula |
| Localizar oficinas | [Escrita](visual09/escrita-08.jpg) | [Escrita](visual09/escrita-09.jpg) | A entrada antiga permanece disponível |
| Iniciar um treino | [Simulados](visual09/simulados-08.jpg) | [Simulados](visual09/simulados-09.jpg) | Ver duração opcional e quantidade antes de abrir filtros |

## O que aparece durante o percurso

- **Estudo reverso**. Na [biblioteca](visual09/reverso-09.jpg) localize D08.M07. Em tela estreita, confira a sequência de [pergunta](visual09/pergunta-09.jpg), [comentário da escolha](visual09/correcao-09.jpg), [exemplo em reais](visual09/exemplo-09.jpg) e [aplicação em cadastros](visual09/aplicacao-09.jpg).
- **Simulado**. Veja a [correção durante o treino](visual09/comentario-09.jpg), o [resumo da entrega](visual09/resultado-09.jpg) e a [seleção de uma questão](visual09/selecao-09.jpg). O roteiro faz uma escolha e deixa brancos propositais para expor a diferença.
- **Tribunais**. Abra o [acervo](visual09/tribunais-09.jpg) e compare o [cargo e as fontes do TJSP](visual09/tjsp-09.jpg) antes de começar os casos.

## Repetir as capturas

Use os dois HTMLs gerados por suas respectivas versões. Com Python, Playwright e Chromium, execute `python tests/comparativo09.py caminho/para/a-0.8.html pasta-de-saida` na raiz da 0.9. O roteiro gera 20 imagens com dados fictícios. A janela inicial mede 1360 × 920 pixels CSS e a etapa de porcentagem usa 390 × 844. Algumas capturas recortam o componente, que pode ser mais alto do que a tela. Fontes e quebras podem variar com o navegador. As verificações de teclado, foco e largura estão descritas em [Inclusão](INCLUSAO_09.md).
