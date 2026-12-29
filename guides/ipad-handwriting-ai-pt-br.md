---
title: "Anotações manuscritas de cálculo e circuitos no iPad com ChatGPT ou Claude"
description: "Guia em português do Brasil: como instalar o InkDraft, conectar um assistente e revisar equações, setas e PDFs anotados sem enviar outra captura de tela."
---

# Anotações manuscritas de cálculo e circuitos no iPad com ChatGPT ou Claude

Se você estuda engenharia, matemática ou física e já usa o ChatGPT ou o Claude como tutor, há uma diferença importante entre enviar uma captura de tela e pedir ao assistente que leia novamente a página que você acabou de corrigir.

**InkDraft para iPad** (`inkdraft.org`) é um caderno para Apple Pencil, compatível com iPadOS 18 ou posterior. Seu conector MCP de somente leitura permite que o ChatGPT ou o Claude leia as imagens das páginas do documento aberto e sincronizado. Para revisar uma alteração, é preciso esperar a sincronização e pedir uma nova leitura na mesma conversa. O assistente não altera sua escrita nem recebe a correção sozinho.

**[Baixar InkDraft na App Store do Brasil](https://apps.apple.com/br/app/inkdraft/id6814674280)** · O caderno local é gratuito. Para sincronizar o documento e dar acesso ao assistente, é necessário o InkDraft Cloud. A App Store brasileira mostra o plano anual por **R$ 79,90** (consulta de 23 de dezembro de 2026); confira o preço final e a elegibilidade para o período de teste antes de assinar. O plano renova automaticamente, salvo cancelamento. Uma conta e um plano compatíveis do ChatGPT ou Claude são necessários separadamente. InkDraft não inclui uma assinatura de IA. A descrição da loja e o guia oficial de conexão estão em inglês.

## Escolha a ferramenta adequada

| O que você precisa fazer | Qual fluxo faz sentido |
| --- | --- |
| Fazer uma pergunta pontual sobre uma foto do exercício | Anexar uma captura de tela diretamente no ChatGPT ou Claude. Não é necessário instalar outro caderno. |
| Criar um novo documento ou diagrama no Goodnotes a partir de uma conversa | Usar a integração oficial do Goodnotes. A [documentação do Goodnotes](https://support.goodnotes.com/hc/en-us/articles/15790373823887-Use-Goodnotes-in-ChatGPT-and-Claude) explica que a integração cria documentos novos, sem analisar os que já estão na biblioteca. |
| Buscar assuntos nas anotações antigas, nas transcrições e nos PDFs | O [conector oficial do Notability](https://notability.com/pt/integrations/ai-apps) pesquisa e lê a biblioteca nos planos compatíveis; o [manual](https://support.gingerlabs.com/en-us/articles/18567238-connect-notability-to-claude-chatgpt-and-other-ai-apps) descreve a leitura de texto reconhecido, inclusive de imagens. A entrega da imagem original da página alterada não é explicitamente documentada nesse fluxo. |
| Rever, em etapas, uma solução manuscrita com setas, equações e diagramas reais | InkDraft lê as imagens do documento atualmente aberto e pode buscar apenas as páginas alteradas depois da primeira leitura completa. |

## Como testar com uma página de exercícios

1. Instale o app no iPad pela [App Store do Brasil](https://apps.apple.com/br/app/inkdraft/id6814674280), entre na sua conta e siga o [guia de conexão do InkDraft](https://inkdraft.org/connect). No iPad, abra **Account & connections** (ícone da conta). Se o Cloud já estiver ativo, não compre novamente. Se você já tem uma assinatura e o Cloud estiver inativo, toque em **Restore Purchases** (restaurar compras). Caso ainda não tenha assinatura, escolha a oferta de Cloud exibida depois de conferir se seu assistente aceita o conector. Ao autorizar o conector no ChatGPT ou no Claude, use a mesma conta do InkDraft e o mesmo método de login usado no iPad (Apple, Google ou e-mail). Usar o mesmo endereço de e-mail com outro método pode abrir outra conta. O e-mail da sua conta do ChatGPT ou do Claude pode ser diferente. Habilite o conector na conversa.
2. Abra um documento de teste. Desenhe, por exemplo, um resistor com uma seta representando o sentido da corrente e escreva a equação correspondente. No menu **Document** (ícone de página), abra **Sync** e aguarde o estado **Synced**. Salvo localmente ou sincronização pendente ainda não confirmam que o assistente pode ler a página atual. Na conversa conectada, peça: “Leia o documento inteiro que está aberto no InkDraft. Descreva a seta e a equação que você realmente vê.” Aguarde a conclusão dessa primeira leitura.
3. Inverta apenas a seta no iPad. Sem criar outra conversa, aguarde **Synced** novamente. Peça: “Leia as páginas que foram alteradas no InkDraft e explique se o sentido da corrente indicado no desenho mudou. Não adivinhe com base na resposta anterior.”
4. Compare a descrição à página. Se o assistente repetir o desenho antigo, confirme o estado da sincronização e peça uma nova leitura. O texto de uma resposta anterior não muda automaticamente quando você altera o caderno. Verifique os cálculos e as interpretações do assistente.

O conector recebe imagens das páginas, não apenas uma transcrição OCR. Imagens grandes podem ser compactadas. As ferramentas de leitura (`get_full_document` e `get_document_changes`) são descritas na [referência técnica do InkDraft](https://inkdraft.org/mcp-reference). Somente o documento atual sincronizado é compartilhado, não todos os cadernos e pastas do iPad. Não há edição de tinta pelo assistente. Use uma página sem informações sensíveis para o teste e consulte a [política de privacidade](https://inkdraft.org/privacy).

> Este guia foi publicado pela equipe do InkDraft. O InkDraft para iPad (`inkdraft.org`) não está afiliado ao `inkdraft.io`. A comparação considera a documentação disponível nesta data, não um teste físico de todos os aplicativos.
