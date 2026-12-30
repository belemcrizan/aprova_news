# Leitura e compreensão das operações

Em **Leitura e preferências**, escolha separadamente tamanho, espaçamento, letra alternativa, comprimento das linhas, tema, contraste, foco e voz. A prévia usa dezenas e unidades. O aplicativo guarda as opções no perfil local e inclui as escolhas no backup. O campo de modo é opcional nas cópias antigas.

| Modo | Experiência oferecida |
| --- | --- |
| Guiado | Para quem deseja percorrer as etapas desde o início. O exemplo fica junto da explicação. |
| Visual | Destaca cada passo inicial e abre os diagramas disponíveis. A legenda e o texto comunicam os mesmos dados. |
| Direto | Começa pelo conceito. Abra o exemplo e a resolução pelo controle na própria parte da aula. |

O modo de leitura é independente da trilha, do edital, da escolaridade e da exigência de 80%. Não exige diagnóstico. Os painéis de apoio ficam nas aulas.

## Roteiro para conferir

1. Em D08.M02, parte 1, compare “3 × 4” com “1.000 + 2”. A multiplicação usa um sinal próprio. O ponto em 1.000 separa o milhar.
2. Em D08.M04, parte 1, identifique oito segmentos de vinte e dois de cinco. As marcas e as legendas permitem comparar os dois totais. O navegador com MathML nativo apresenta a fração vertical. Se ele não disponibilizar a interface, a fração continua em texto linear. A igualdade permanece disponível para copiar.
3. Em D08.M07, parte 5, confira o aumento e o desconto sucessivos. Os números apresentam a base, a parcela e cada novo preço. Abra o laboratório para repetir a experiência com outros valores.
4. Ative **Ler sinais por extenso** para acompanhar expressões reconhecidas nos exemplos e devolutivas. A voz local lê operações, parênteses, frações numéricas, raízes quadradas simples, expoentes e moeda. A soletração preserva o texto literal. A voz depende de uma instalação local em português.

## Contratos e limites

O módulo de apresentação reconhece cadeias numéricas restritas. Não avalia código, calcula notas nem altera os itens do banco ou as alternativas de prova. Identificadores, referências, endereços, datas e trechos reconhecidos como código são preservados. A expressão de exemplo `10000*1.2*0.8=9600` é exibida como `10.000 × 1,2 × 0,8 = 9.600` em explicações didáticas. Não há inferência automática do sinal entre dois números soltos. Pontos ambíguos e notação algébrica complexa precisam de revisão de contexto.

Os tokens de cor de superfície, texto, ação, contorno e foco são compartilhados pelos diferentes temas. As classes `.mathHelp`, `.mathWords`, `.equation` e `.fractionStrip` representam os painéis, leitura em palavras, linhas de cálculo e segmentos com legenda. Tamanho de texto da página e escala de zoom permanecem compatíveis com os perfis anteriores.

Execute `node --test tests/human.test.js tests/support.test.js`. A verificação local cobre notação, síntese simulada, preservação de literais e preferências, além do contraste dos tokens principais. Ainda faltam avaliação da compreensão com estudantes e testes com leitores de tela em cada plataforma. A automação não homologa conformidade integral nem comprova revisão docente de todo o acervo.
