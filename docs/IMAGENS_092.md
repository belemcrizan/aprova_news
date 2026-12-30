# Aulas e prática em 0.9.2

Comparação da 0.9.1 com a 0.9.2 em Chromium. Os perfis são sintéticos. As capturas mostram fluxos exercitados pelo aplicativo. A validação por pessoas e com leitores de tela continua pendente.

| Fluxo | Anterior | Atual | O que observar |
| --- | --- | --- | --- |
| Aula | [0.9.1](visual092/aula-091.jpg) | [0.9.2](visual092/aula-092.jpg) | Seletor do objetivo, acesso ao guia e navegação lateral |
| Aula no celular | [0.9.1](visual092/aula-movel-091.jpg) | [0.9.2](visual092/aula-movel-092.jpg) | Prioridade do texto e controles em uma coluna |
| Nivelamento | [0.9.1](visual092/nivelamento-091.jpg) | [0.9.2](visual092/nivelamento-092.jpg) | Escolha do escopo com o catálogo ampliado |
| Simulados | [0.9.1](visual092/simulados-091.jpg) | [0.9.2](visual092/simulados-092.jpg) | Atalhos de treino e prova, configuração opcional |
| Simulados no celular | [0.9.1](visual092/simulados-movel-091.jpg) | [0.9.2](visual092/simulados-movel-092.jpg) | Sequência de ações em tela estreita |
| Estudo reverso | [0.9.1](visual092/reverso-091.jpg) | [0.9.2](visual092/reverso-092.jpg) | Rota de porcentagem mantida |
| Tribunal | [0.9.1](visual092/tribunal-091.jpg) | [0.9.2](visual092/tribunal-092.jpg) | Ficha do recorte do TJSP de 2025 |

## Guia de porcentagem

O guia combina escolha de etapa com anotações pessoais. A mesma atividade pode ser lida em [tela estreita](visual092/guia-movel-092.jpg).

![Tela de estudo de proporcionalidade com três caminhos e painel de notas](visual092/guia-092.jpg)

Em [duas mudanças de preço](visual092/taxas-092.jpg), uma taxa de 20% aplicada ao novo preço produz um desconto diferente do aumento inicial. O controle de seleção no [caderno](visual092/caderno-092.jpg) recupera dúvidas e anotações. O [caso de ordenação](visual092/caso-092.jpg) mostra a sequência de raciocínio e um limite da regra.

Para reproduzir as 19 imagens, execute `python tests/comparativo092.py caminho/para/aprova091.html docs/visual092` depois do build e com Chromium disponível. O roteiro usa 1.360 × 920 e 390 × 844 pixels. A captura de um componente respeita sua altura natural.
