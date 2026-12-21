# Roteiro de apresentação — Credenciamento de ICTs · MVP5

**Data:** 21/12/2026 · **Duração estimada:** ~7:30 (ritmo calmo)
**Ordem:** Lukas abre (slides 01 a 05) → cada integrante apresenta o seu slide (06 Lukas, 07 Gabriel, 08 Alison, 09 Kaique) → Kaique segue com o produto na prática (10) → Lukas retoma para os resultados e o encerramento (11 e 12).
**Como usar:** fale com suas palavras; o texto é o caminho, não precisa decorar. As falas complementam o que está na tela, não repetem. Termos técnicos sempre com uma explicação curta.
**Combinados:** é um MVP em construção, em ambiente de testes e com dados fictícios. Diga "desenvolvemos", "funciona em ambiente de testes" ou "está em construção". Nunca "está pronto".
**Base dos números:** revalidação de 21/12/2026 (473 testes aprovados). A auditoria de 14/12 foi só referência histórica.

---

## 01 · Abertura — 20 s
**Na tela:** Credenciamento de ICTs · MVP5

**Lukas**

"Boa tarde a todos! Somos o Squad 5 da Residência Web3 e vamos apresentar a evolução do Credenciamento de ICTs. ICT é uma Instituição Científica, Tecnológica e de Inovação, ou seja, as instituições que fazem pesquisa e inovação no país."

*Lukas continua no slide 02.*

## 02 · O problema — 30 s
**Na tela:** Documentos, decisões e prazos espalhados levam à pergunta: está credenciada hoje?

**Lukas**

"Imagine que alguém precisa responder uma pergunta simples: essa instituição está credenciada agora? Hoje, para ter certeza, é preciso reunir documentos, decisões e prazos que ficam em lugares diferentes. E o credenciamento não é um carimbo único: tem cadastro, pedido, análise, validade, auditoria e renovação. Sem um registro confiável, tudo vira conferência manual."

*Lukas continua no slide 03: como resolvemos isso.*

## 03 · Nossa solução — 40 s
**Na tela:** Sistema web, armazenamento privado e blockchain

**Lukas**

"Nossa solução junta duas camadas. O sistema web é onde as pessoas trabalham: cadastram, pedem, decidem e consultam. Os documentos e dados pessoais ficam guardados em área privada. E na blockchain, que é um registro compartilhado que não pode ser reescrito, fica só o que prova a situação: o prazo, o estado e a impressão digital do documento, que chamamos de hash. Se alguém mexer no arquivo, o hash muda. Assim, quem consulta confere a situação sem nunca ver o documento."

*Lukas continua no slide 04: o que mudou desde a última apresentação.*

## 04 · Evolução do projeto — 40 s
**Na tela:** Primeira etapa (início de outubro) × etapa atual (21 de dezembro)

**Lukas**

"Na primeira apresentação, em outubro, mostramos os fundamentos: a arquitetura decidida, os riscos mapeados, as regras de acesso, a página pública e o cadastro da instituição no contrato. As próximas etapas estavam prontas, mas ainda em revisão. De lá para cá, tudo isso foi revisado e integrado, e entraram peças novas: login seguro com perfis, cadastro de ICT pelo sistema com registro na blockchain, envio de PDF com impressão digital, o leitor de eventos da rede e a regra de vencimento da habilitação."

*Passar a palavra: “Agora vou apresentar o time.”*

## 05 · Organização da equipe — 25 s
**Na tela:** Quatro cards: Lukas, Gabriel, Alison e Kaique

**Lukas**

"Para entregar isso, dividimos o trabalho em quatro frentes que se complementam. Eu cuido da arquitetura e das regras de negócio. O Gabriel, da blockchain e da automação. O Alison, da segurança e da integração entre as partes. E o Kaique, da interface e da experiência web. Tudo com a mentoria e a revisão do Heitor. Cada um agora mostra o que entregou."

*Passar a palavra: “Lukas, pode seguir.”*

## 06 · Lukas Alexandre — 45 s
**Na tela:** Ciclo de credenciamento em 7 etapas + quatro áreas de entrega

**Lukas**  
*Ação: Apontar o ciclo no alto do slide, da esquerda para a direita.*

"Esse ciclo é o coração do projeto: da inscrição da ICT até a consulta pública. As sete etapas já existem e funcionam no contrato inteligente, que é o programa na blockchain que aplica as regras. Minha parte foi desenhar essa arquitetura e mapear os riscos, escrever as regras de ativação, auditoria, renovação e vencimento, ligar o sistema à blockchain e cuidar do login e do envio de documentos com impressão digital."

*Passar a palavra: “Gabriel, mostra como isso vira um registro na rede.”*

## 07 · Gabriel — 45 s
**Na tela:** Da operação ao registro verificável + resultado do ciclo completo

**Gabriel**  
*Ação: Apontar os quatro passos no alto e, depois, a faixa com o resultado do ciclo.*

"Eu cuido de como uma ação vira um registro que qualquer um pode verificar. Alguém faz uma operação, por exemplo aprovar uma solicitação. O contrato confere se a pessoa tem permissão. Se tiver, a decisão é gravada na blockchain, com data e responsável. E um leitor de eventos avisa o sistema. Eu criei os contratos de solicitação e decisão, os scripts que automatizam a implantação e o cadastro, e o teste do ciclo completo. Essa faixa é o resultado real de uma execução que fizemos hoje: do pedido pendente até a habilitação e a renovação."

*Passar a palavra: “Alison, e quem pode fazer cada coisa?”*

## 08 · Alison — 45 s
**Na tela:** Perfis → login e permissão → dados privados e blockchain

**Alison**  
*Ação: Apontar os quatro perfis à esquerda e a caixa do meio.*

"Eu cuido para que cada pessoa só faça o que pode. Existem quatro perfis: a ICT, o órgão credenciador, o auditor e o administrador. Todo acesso passa por login e por uma checagem de permissão: se o perfil está errado, o sistema barra. Eu defini as regras de custódia das chaves, montei a base de usuários com senhas guardadas com proteção forte, e fiz a ponte entre o sistema e a blockchain: o pacote compartilhado com o contrato, a leitura da rede e o cadastro de ICT, que usa um identificador anônimo na rede."

*Passar a palavra: “Kaique, e o que o usuário vê?”*

## 09 · Kaique — 45 s
**Na tela:** Capturas reais: página pública, login e área interna

**Kaique**  
*Ação: Apontar cada captura. São telas reais do sistema rodando, com dados fictícios.*

"Eu cuido da parte que as pessoas enxergam. Esta é a página pública, que explica o projeto sem jargão e deixa claro que é uma prova de conceito. Este é o login, com sessão segura. E esta é a área interna, já com o menu de Solicitações, Habilitações e Auditorias. Sendo honesto: o menu e a estrutura estão prontos, mas as telas de dentro ainda estão em construção. Também montei uma verificação automática que impede o projeto de piorar a cobertura de testes dos contratos."

*Kaique continua no slide 10.*

## 10 · O produto na prática — 40 s
**Na tela:** Capturas reais + o que tem tela, o que funciona sem tela e o que está em construção

**Kaique**  
*Ação: Se o ambiente local estiver no ar, abrir a página pública e fazer o login ao vivo. Se não, usar as capturas do slide.*

"Agora o produto de verdade. Aqui estão a página pública e a área interna, depois do login. Vale separar em três grupos: o que já tem tela, que é a página pública, o login e o menu; o que funciona mas ainda não tem tela, como o cadastro de ICT, o registro na blockchain e o ciclo completo, que rodam pelo sistema e por scripts; e o que ainda está em construção, que são as telas de solicitação, decisão e consulta. Tudo isso em ambiente local, com dados fictícios."

*Passar a palavra: “Lukas, como validamos tudo isso?”*

## 11 · Resultados e validações — 40 s
**Na tela:** 473 testes, 7/7 etapas no contrato, coberturas e segurança

**Lukas**

"Como sabemos que o que entregamos funciona? Rodamos hoje todos os testes automatizados: são 473, e todos passaram. As sete etapas do ciclo estão validadas no contrato, que tem cobertura total das linhas de código. O gráfico do meio mostra o caminho que falta: o contrato está completo, o sistema cobre uma etapa inteira e duas parcialmente, e as telas têm só a estrutura. Na segurança: senhas protegidas, acesso por perfil no sistema e no contrato, e nenhum documento vai para a rede, só o hash."

*Lukas continua no slide 12.*

## 12 · Próximos passos e encerramento — 35 s
**Na tela:** Disponível · Em desenvolvimento · Próximas entregas

**Lukas**

"Resumindo onde estamos: o que está disponível já forma a base. Em desenvolvimento, estamos espelhando no sistema os registros lidos da blockchain. E as próximas entregas conectam o que foi construído: solicitação, decisão e habilitação pelo sistema, a consulta pública, os alertas de vencimento, as telas do fluxo e a publicação na Sepolia, que é o ambiente público de testes da blockchain. O objetivo continua o mesmo: registrar, acompanhar e verificar credenciamentos de forma simples, confiável e rastreável. Obrigado! Ficamos à disposição para perguntas."

*Fim. Abrir para perguntas.*

---

## Tempo por apresentador
| Quem | Slides | Tempo |
|---|---|---|
| Lukas | 01, 02, 03, 04, 05, 06, 11, 12 | 4:35 |
| Gabriel | 07 | 0:45 |
| Alison | 08 | 0:45 |
| Kaique | 09, 10 | 1:25 |

## Perguntas prováveis e respostas curtas
**1. O que já funciona de verdade?**
O ciclo completo de credenciamento (7 etapas) funciona e é testado no contrato; o login com perfis, o cadastro de ICT com registro na blockchain de testes e o envio de PDF com hash funcionam pelo sistema. Na interface há a página pública, o login e a área interna com menu; as telas de dentro estão em construção.

**2. Por que blockchain?**
Porque o credenciamento precisa de um histórico que ninguém consegue reescrever depois. Cada decisão fica registrada com data e responsável, e quem consulta não depende de uma base controlada por uma pessoa só.

**3. O que fica público e o que fica privado?**
Na rede ficam só a referência anônima da ICT, a área, o estado, a validade e os hashes. Documentos, razão social, CNPJ e dados pessoais ficam em armazenamento privado.

**4. O que é Sepolia? Já publicamos lá?**
É o ambiente público de testes da blockchain. Ainda não: hoje tudo roda em blockchain local de testes. A publicação na Sepolia é uma das próximas entregas.

**5. Dá para consultar uma ICT pelo sistema agora?**
A consulta já existe no contrato e a página pública mostra um exemplo com dados fictícios. A rota e a tela de consulta pública ainda são próximas entregas.

**6. O que falta para o MVP?**
Conectar o que foi construído: solicitação, decisão e habilitação pelo sistema, consulta pública, alertas de vencimento, telas do fluxo e publicação na Sepolia.

**7. Como garantem a qualidade?**
473 testes automatizados passando (contratos, sistema, web e pacote compartilhado) e cobertura total das linhas do contrato principal. Não temos testes automatizados de navegador ainda.

**8. Por que só há uma etapa completa no sistema?**
Porque construímos primeiro o contrato, que é a base das regras, e depois as integrações. Agora o trabalho é ligar sistema e telas a cada etapa.
