# Capas e motivos de orientação · edição visual 0.9.3

## Função e uso

As 60 capas de disciplinas e os dez motivos de eixo ajudam a reencontrar uma área no catálogo. São 70 composições originais, uma por ID curricular. A mesma arte em outra rota continua sendo uma única composição. Nenhuma entra na contagem de figuras de ensino, perguntas ou exemplos.

O nome da disciplina e a ação do cartão pertencem ao HTML. As capas são decorativas, com `alt=""` e o grupo oculto para tecnologias assistivas. A pessoa pode escolher e abrir uma matéria com a imagem desligada. Os nomes de motivos em `artLabels093` servem à curadoria. Repeti-los no link acrescentaria uma segunda leitura da mesma pista.

- **D01 e D02.** Livro com marcador e lápis identifica a área de Língua Portuguesa. A lupa sobre uma folha destaca o gesto de examinar o texto em Interpretação.
- **D13 e D15.** A urna usa bolas com duas marcas diferentes e um dado ao lado. Em inferência, a lupa enquadra um subconjunto de pontos. Os padrões de pontos são decorativos, sem valor amostral associado.
- **D26.** A silhueta conceitual representa um território com paisagens variadas. É imprópria para medir, identificar fronteiras ou responder questões cartográficas.
- **D51 e D60.** A cena de atendimento apresenta duas pessoas conversando em um balcão baixo. A de segurança pública usa a instituição e um escudo de proteção, sem arma ou brasão oficial.

## Origem e edição

Os desenhos foram compostos diretamente em [art093.js](../src/art093.js) para o Aprova. As peças compartilhadas, como livros, folhas e figuras humanas, também são originais. Neste conjunto não foram incorporadas fotos, capturas de terceiros, marcas, fontes, personagens licenciados ou imagens obtidas de serviços externos. O uso é o do próprio projeto. O parecer jurídico sobre redistribuição continua pendente.

A função `art093(id)` produz, quando solicitada, um SVG escalável de proporção 3:2 em uma prancheta de 300 × 200. `artPaper093(id)` fornece a cor de apoio de cada eixo. O componente do catálogo usa o enquadramento inteiro e pode preencher o espaço lateral com essa cor, sem distorcer ou cortar o desenho. A fonte comum ocupa 38.976 bytes nesta revisão. As 70 strings SVG individuais somariam 222.869 bytes antes da codificação de URL, entre 1.698 e 8.145 bytes por composição. O pacote contém a fonte compartilhada. A soma das strings não indica a transferência inicial da aplicação.

## Controle de qualidade

Na revisão técnica desta edição, as ilustrações foram vistas em cores e em uma prancha monocromática, com atenção às sobreposições, aos símbolos, aos limites do quadro e à diferença entre assuntos próximos. Foram ajustadas, entre outras, as silhuetas das duas línguas estrangeiras e a posição do escudo em D60. No Chromium 149, com a rede desligada, as 70 imagens foram decodificadas com tamanho intrínseco de 300 × 200. A verificação de pixels em relação ao fundo indicou margem mínima de 13 pixels no enquadramento. Resta avaliar reconhecimento, conforto e leitura com pessoas usuárias e em telas físicas variadas.

Para executar a regressão após uma alteração, rode `npm test` ou `npm run catalog` seguido de `node --test tests/art093.test.js`. Os testes comparam IDs e paletas com o catálogo, verificam a distinção de composição após remover as cores, rejeitam marcação interativa e entradas desconhecidas. A diferença de marcação não mede compreensão. Para cada troca de arte, confira novamente o cartão, o cabeçalho de matéria e o modo sem imagens. Renove as evidências e a versão dos ativos modificados.
