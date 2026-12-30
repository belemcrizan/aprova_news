# Quadros didáticos de 0.9.3

A coleção em `src/scenes093.js` contém 60 quadros autorais, um por disciplina, vinculados a 60 objetivos de tópico do catálogo. Suas 192 linhas de dados permitem ler relações ou etapas em três colunas, com contexto, conclusão, erro típico e uma segunda aplicação resolvida. Os cenários são hipotéticos. Nenhum item amplia a contagem de questões, exemplos históricos ou cartões de memória. As situações adicionais não atribuem nota.

## Como conferir

- `D01.M14.T02` compara “Não espere.” com “Não, espere.” no diálogo proposto. A aplicação pede distinguir a negativa da orientação de revisar antes de enviar.
- `D08.M04.T01` mantém a faixa de um metro enquanto compara 3/8, 6/16 e 15/40. A transferência muda o comprimento total para dois metros e pede a parte restante, em centímetros.
- `D42.M05.T01` distingue pronunciamentos do juiz e julgamento colegiado. O exemplo de apelação ilustra o art. 204 do CPC. A aplicação exige identificar o acórdão quando a votação ocorre por maioria.

Os 15 quadros com referência externa identificam o documento e sua consulta em 30/12/2026. Incluem os arts. 203 e 204 do [Código de Processo Civil](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm), além de textos oficiais e de divulgação científica. As explicações e as situações de aplicação foram escritas para o Aprova. O vínculo não equivale à validação da instituição citada. Em matéria jurídica, confira a vigência e o recorte exigidos pelo edital.

Execute `node --test tests/scenes093.test.js` após gerar o catálogo. O teste verifica IDs, estrutura, permanência de trechos críticos, distinção textual das aplicações e cálculos selecionados. Até a revisão docente e jurídica e a avaliação com estudantes, a eficácia pedagógica e a interpretação das descrições permanecem em aberto.
