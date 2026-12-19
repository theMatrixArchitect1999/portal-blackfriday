# Release notes

## v015 — 19/12/2026

### Correção Samsung 5K2K / DQHD

- Samsung Odyssey G7 G75F 40 LS40FG756 e ViewFinity S8 S85TH 40 LS40H850 adicionados como 5K2K 5120×2160, mercado global/importação.
- Samsung Odyssey G9 OLED 49 G93SD/G93SC adicionados como DQHD 5120×1440 (não rotulados como 5K2K).
- Samsung Odyssey G7 G75F 37 4K adicionado com ficha/preço BR sem inventar Pix/parcelas.
- 10 Samsung no catálogo, com PPI e avaliação Mac mini M4; 2 históricos reais permanecem apenas onde há correspondência exata.


### Atualização ampla de monitores

- Categoria ampliada de 23 para 26 modelos nos recortes 27/32/38,9/39,7/40/43/51,5 polegadas e resoluções 4K/5K2K.
- Adicionados Dell Pro P4326QEB (43\" 4K), Alienware AW3926QW (38,9\" 5K2K) e Dell UltraSharp U4025QW (39,7\" 5K2K).
- 15 ofertas ativas revalidadas; 14 Dell/Alienware + ASUS ProArt PA329CDV.
- Preço, Pix, parcela, loja, vendedor, condição, estoque, data e limitações de login registrados sem inferência.
- PPI, resolução em pixels e aderência ao Mac mini M4 incorporados em cards, tabela, filtros e fichas.
- 17 fotos oficiais confirmadas; 2 históricos reais (Dell P2725QE/Zoom e Samsung LS32FG810SNXZD/BenchPromos).
- Modelos LG/Samsung/ASUS/Acer/MSI sem variante exata continuam em n/i ou bloqueados, sem falsa associação.
- Nenhum parcelamento Amazon Prime/Cartão Amazon 21x foi afirmado sem prova na página.

## v014 — 29/11/2026

- Ordem de controles padronizada: Visualização, Filtros em largura total e Colunas/Linhas em acordeões separados, um por linha.

### Identidade visual Bibliotecas SP

- Protótipo visual do administrador aplicado como direção de identidade: verde `#0B7F58`, verde-claro `#E2F4EC`, superfícies `#F6F7F9/#FFFFFF`, contornos suaves, cartões e Nunito.
- Header simplificado, ações compactas e botões/abas ativos seguem o padrão verde profundo.
- Seletor persistente de tema nas 8 páginas: Verde claro, Azul claro, Violeta claro e Escuro.
- Temas não alteram dados, filtros, visualizações ou preferências de produto.
- Validado em 390 e 1365 px em Home + 7 categorias, sem erro ou overflow.

## v013 — 29/11/2026

- Histórico Zoom agora oferece 1 mês, 2 meses, 6 meses e 1 ano; abre por padrão em 1 mês.

### Cobertura ampliada do histórico de preços

- 29 históricos exatos ativos no portal: 26 TVs, 1 monitor Dell P2725QE, 1 Xiaomi X20 Max e 1 Kindle.
- Mapa ampliado para 32 entradas; 3 permanecem demonstrativas sem associação ao catálogo.
- TVs recebem histórico por SKU/key com 26 matches validados; 114 permanecem sem correspondência segura.
- Celulares, tablets e aspiradores verticais continuam com `$` desabilitado até existir correspondência exata por SKU/capacidade/geração.
- Buscapé não foi incorporado por falta de endpoint público/evidência técnica equivalente.
- BenchPromos adicionado para o Samsung Odyssey OLED G8 LS32FG810SNXZD: 30 dias com séries À vista e Parcelado, legenda e métricas separadas.


### Histórico de preços ampliado

- O mapa Zoom agora aceita mais de quatro entradas e produtos por `id` ou `key`.
- Dell Pro P2725QE associado ao Zoom 13994330 com match exato por modelo, 27" e 4K: 35 mudanças; faixa R$ 2.731,41–3.839,00; atual R$ 2.735,10.
- Ícone `$` aparece em todos os produtos: ativo quando há histórico validado; cinza/desabilitado quando ainda não existe match seguro.
- Buscapé permanece somente como fonte planejada até existir endpoint/evidência estável equivalente.


### Dell e Alienware 4K/4K+

- Categoria Monitores ampliada para 23 modelos, com 13 Dell/Alienware oficiais de 27 e 32 polegadas em 4K.
- Incluídos UltraSharp, Pro, Dell S e Alienware: 6 modelos de 27" e 7 de 32".
- 13/13 imagens oficiais validadas no CDN Dell como `image/png`.
- Preços, painel, resolução, Hz e oferta direta atualizados; 6K Dell ficou fora do recorte porque os modelos vendidos são de 51,5".
- Sem duplicar os Dell S3225QS/U3225QE já existentes; a ficha foi atualizada.
- Manifesto de fontes v2 recebeu os 13 produtos, fontes e assets oficiais.
- Preço por loja da categoria Monitores ganhou produto em 2 linhas: tags e ícones lado a lado; tabela interna rolável sem comprimir as colunas.
- TVs: “Só essenciais” e estado inicial da aba Preço por loja mostram apenas Sistema, Menor preço e Loja oficial.

## v012 — 29/11/2026

### Foto rápida em Produtos

- Ícone de câmera adicionado aos produtos nas visualizações Cards e Tabela das 7 categorias.
- Abre modal com imagem oficial, fonte/atribuição ou placeholder “Foto oficial n/i”.
- Ícone disponível em 211 linhas/cards do portal, sem alterar o card compacto.

### Visualização sem switch binário

- Todos os switches remanescentes das TVs foram substituídos por Cards · Tabela · Fotos.
- Controles de Destaques, Prós e contras e Tecnologias ficam fora do acordeão de filtros.
- Produto, Flagships e painéis auxiliares compartilham o mesmo padrão segmentado.

## v011 — 29/11/2026

### Design system compartilhado

- CSS compartilhado para header, Voltar, containers, abas, filtros, modos de visualização, cards, tabelas, badges e modais.
- Navegação de abas padronizada com roving tabindex, `aria-controls`, Arrow/Home/End e foco visível.
- Home usa 1/2/3 colunas; categorias usam controles mínimos de 44 px em mobile.
- Validado nas 8 páginas (Home + 7 categorias) em 390/768/1365/1920 px, sem overflow.

### Histórico de preços (Zoom)

- Mapa manual exato em `admin/zoom-map.json`; sem associação fuzzy.
- Coletor `admin/atualizar-historico-zoom.mjs`: endpoint Zoom, 12 meses, limite de 1 req/s, timeout, cache local, status/confiabilidade e pontos compactados.
- Quatro históricos demonstrativos coletados: LG 13993919, Samsung Essential S3 13994332, Galaxy S25 Ultra 13564531 e Kindle 12483228.
- Kindle (11ª geração, 16 GB, 6") correspondido ao portal: 80 mudanças, R$ 467,10–899,00; atual R$ 683,05.
- Botão `$` e modal com alternância 6 meses/1 ano, cartões de mínimo/máximo/atual, SVG de degraus e link/fonte Zoom, sem CDN.
- Aviso: menor preço diário observado pelo Zoom; ofertas Amazon permanecem excluídas das recomendações.

## v010 — 29/11/2026

### Fotos oficiais das TVs

- 119 de 140 TVs com imagem oficial do fabricante confirmada (todos os flagships): TCL 32, Samsung 30, LG 23, Hisense 16, Philips 15, Semp 2, Toshiba 1.
- 21 pendentes com motivo registrado (marcas sem site oficial acessível: Haier, Aiwa, Xiaomi BR, Tesla, Vizzion etc.).
- Total do portal: 158 de 211 produtos com foto oficial.

### Notas compactas nas colunas

- Textos entre parênteses (ex.: "nativo não confirmado", "típico, ficha Fast Shop") viraram ícone ⓘ clicável nas colunas Hz, Nits, Som, Nota Amazon, RTINGS, Outra nota e Tecnologia das TVs — 222 notas convertidas.
- Clique abre o modal com a nota completa; hover mostra tooltip.
- Colunas reduzidas: tabela de TVs de 3078 para 2292 px de largura total.

### Navegação padronizada

- Botão "← Portal" com ícone de seta à direita do cabeçalho nas 7 categorias.
- Identidade da categoria (ícone + nome + subtítulo) à esquerda, no padrão da página de TVs.

### Flagships com 3 modos

- Seletor ▦ Cards · ▤ Tabela · ▧ Fotos também na aba Flagships das 7 categorias.
- TVs: matriz marca×atributo preservada como modo Tabela; Cards/Fotos derivados dos 9 flagships.
- Persistência separada por categoria; mesma contagem nos 3 modos.

### Alinhamento das abas

- Abas compartilham o container/max-width do conteúdo em todas as larguras (antes: até 230 px de desalinhamento em telas de 1920 px).
- Estilo pill unificado com a identidade do portal; validado em 390/768/1365/1920 px, 28 combinações com delta 0 px.

## v009 — 29/11/2026

### Três modos de visualização

- Seletor segmentado de três opções (Cards · Tabela · Fotos) nas sete categorias, substituindo o switch binário.
- Cards: layout compacto original preservado.
- Tabela: tabela original preservada.
- Fotos: cards maiores com imagem oficial do fabricante ou aviso "Foto oficial n/i".
- Escolha persistida por categoria em localStorage.
- Os três modos exibem exatamente o mesmo conjunto filtrado (validado por contagem nas 7 categorias).

### Fotos oficiais

- 39 de 211 produtos com imagem oficial confirmada: celulares 12/12, tablets 13/16, e-readers 6/13, aspiradores verticais 5/12, robôs 2/6, monitores 1/12.
- TVs (0/140) em pesquisa dedicada por marca; nenhuma imagem é inventada ou tirada de marketplace.
- Metadados por imagem: URL, fonte, rótulo, status de direitos e data de acesso.

## v008 — 29/11/2026

### Celulares

- Nova categoria com 12 smartphones premium, flagships e dobráveis do Brasil e global.
- Mercado/país, OS, GMS, importação e garantia local explicitados por produto.
- Filtros de formato/proporção, tela, plataforma, chip, RAM, storage, câmeras, bateria, carga, peso, mercado, preço, vendedor e condição.
- Cards, tabela, preços/ofertas, destaques, flagships, prós/contras, fichas, modais e fontes.
- JSON incorporado para funcionamento offline e manifesto do sincronizador atualizado.

### Tablets

- Nova categoria com 16 tablets Apple, Huawei, Xiaomi, Redmi, Samsung e OnePlus.
- Brasil/global, chips, caneta, teclado e ofertas separados por produto.
- Filtros, cards/tabela, fichas, destaques, flagships, preços e fontes.

### E-readers

- Nova categoria com 13 leitores Kindle, Kobo, PocketBook, Boox, reMarkable e Huawei.
- Filtros de tela, tinta eletrônica, luz, formato, ecossistema, caneta, água, áudio, bateria e preço.
- Fichas, destaques, prós/contras, fontes e operação offline.

### Atualização recorrente

- Data e hora no fuso de Brasília nas categorias e no portal.
- Samsung Shop e Samsung VIP agora são canais distintos.
- Stub de acesso registra catálogo, preço, cupom, login, sessão, bloqueio e diferença antes/depois do login.
- Sincronizador valida o lote inteiro antes de gravar e escapa JSON incorporado.
- Contrato de fontes v2 criado com providers, canais, fontes, produtos, ofertas, reviews, assets e execuções.
- Samsung VIP monitor: 4 produtos de 32" e 4 combos catalogados; cupom depende de validação por SKU no carrinho.
- Preços unitários e combos permanecem separados para não distorcer o comparativo.

## Backlog de próximas versões

### Coleta Samsung autenticada e cupons

- [ ] No Samsung VIP autenticado, coletar catálogo e testar cupons, incluindo `LIVESHOP`, `BF2026` e outros exibidos pelo próprio site.
- [ ] Registrar por SKU: preço-base, preço-final, cupom aceito/rejeitado, parcelas, Rewards, frete, estoque e elegibilidade.
- [ ] Repetir a validação no carrinho da Samsung Shop pública.
- [ ] Não inferir funcionamento de cupom fora do SKU, conta, CEP ou período exibido.
- [ ] Pausar em login, MFA, captcha ou loop; solicitar intervenção manual sem receber senha/token no chat.

### Fotos e resumo editorial

- [~] Adicionando foto principal por produto, priorizando imagens oficiais do fabricante e mantendo fallback “Foto oficial n/i”.
- [~] Criando três modos independentes: cards compactos existentes, tabela existente e cards maiores com foto.
- [ ] Guardar URL, fonte/crédito, data, proporção e fallback local da imagem.
- [ ] Exibir bottom line curto do consenso de veículos/especialistas, com link para a análise.
- [ ] Separar opinião editorial, ficha técnica e oferta comercial.

### Repositório de fontes e reviews

- [ ] Catalogar fabricantes, lojas, marketplaces, comparadores, shopping Google/Bing, buscadores, órgãos de teste e veículos.
- [ ] Guardar papel, prioridade, confiança, frequência, bloqueio/login, estratégia e status por fonte.
- [ ] Incluir PCWorld, The Verge, Tom's Guide, RTINGS, Wirecutter, TechRadar, CNET e fontes regionais relevantes, respeitando copyright.
- [ ] Registrar `public`, `login`, `captcha`, `forbidden`, `unstable` ou `retired` como estado da fonte.

### Datas e rastreabilidade

- [ ] Exibir a última atualização com data e hora, incluindo fuso de Brasília, em todas as categorias e no portal.
- [ ] Manter timestamps separados para coleta das fichas, preços e ofertas.

### Canais Samsung

- [x] Tratar Samsung Shop e Samsung VIP como canais distintos, com tags próprias.
- [ ] Registrar promoções, cupons, condições, CNPJ/vendedor, condição do produto e elegibilidade de cada canal.
- [x] Samsung VIP exige autenticação: sem sessão, o canal e seus preços permanecem n/i; não são inferidos.
- [x] Login VIP confirmado por evidência visual da área Assinaturas > Ativas.
- [x] Benefícios autenticados catalogados: cupom mensal 5%, Rewards, Samsung Care+, frete/preços especiais.
- [ ] Validar o cupom/benefício por SKU no carrinho e registrar preço antes/depois.

### Celulares

- [x] Criar categoria de celulares.
- [x] Separar e filtrar modelos dobráveis/foldables.
- [x] Mapear celulares compactos, altos, largos e com proporções de tela/tela externa diferentes.
- [x] Considerar modelos Huawei futuros e de fora do Brasil, identificando mercado, OS, origem da oferta e GMS.
- [x] Incluir chips, sistema, RAM, armazenamento, câmeras, bateria, carregamento, dimensões, peso, formatos e preços.
- [x] Distinguir lançamento global/importação/oferta local sem inventar garantia ou suporte.

### Tablets

- [x] Criar categoria de tablets.
- [x] Incluir iPad mini, demais iPads, tablets Huawei (inclusive compactos), Xiaomi, Redmi e outras marcas relevantes.
- [x] Criar filtros por marca, tamanho, proporção, painel, sistema, chip/processador, RAM, armazenamento, caneta, teclado, conectividade, bateria e preço.
- [x] Exibir tags e fichas dos chips/componentes, além de disponibilidade Brasil/global e condição/vendedor da oferta.

### E-readers

- [x] Implementar categoria completa de e-readers.
- [x] Incluir comparativos de tela, iluminação, tamanho, resolução, formato, resistência à água, áudio, caneta, peso, bateria, armazenamento, loja/ecossistema e preço.
- [x] Aplicar Home, ficha técnica por ícone, tags, filtros, vendedor/condição, fontes e relação de atualização do crawler.

### Critérios transversais pendentes

- [ ] Atualizar o manifesto `admin/fontes-atualizacao.json` ao criar cada categoria.
- [ ] Manter URLs oficiais globais e locais separadas.
- [ ] Preservar `n_i` para dados ausentes e separar ofertas nova/usada/recondicionada.
- [ ] Validar schemas e plano do crawler com agente especializado antes de ampliar a atualização automática.

## v007 — 29/11/2026

### Interface

- Ficha técnica passou a usar somente o ícone de documento nas quatro categorias.
- O ícone mantém tooltip e rótulo acessível, com ação de 38 px.
- O botão ficou discreto no rodapé dos cards, sem ocupar a largura total.
- Cabeçalho mobile das TVs alinhado ao padrão: Home à esquerda e ações à direita.
- Tabelas, cards, destaques e fichas mantêm o mesmo acesso compacto.
- Conferência visual concluída em desktop e 390 px nas quatro categorias.

## v006 — 29/11/2026

### Portal

- Nova tela inicial com TVs, Monitores, Aspiradores robôs e Aspiradores verticais.
- Estrutura preparada para novas categorias.
- Dependências locais, sem CDNs.
- Manifesto de fontes versionado em `admin/fontes-atualizacao.json`.

### TVs

- Aba “Tabela mestre” renomeada para “Produtos”.
- Botão de ficha técnica em modelos individualizados.
- Tags de Flagship, 4K e Hz nativo nas visualizações aplicáveis.
- Botão Home “Voltar ao portal”.
- Filtros de tipo de vendedor e condição.
- Ofertas anotadas como empresa ou não informado, nunca inferindo pessoa física sem evidência.

### Novas categorias

- Monitores: 8 modelos 32" FHD/4K.
- Aspiradores robôs: 6 modelos premium/flagship.
- Aspiradores verticais: 12 modelos premium/flagship.
- Todas incluem fontes, ressalvas, fichas, filtros, preços, tags, prós/contras e Home.
- Filtros comuns para tipo de vendedor e condição: novo, usado, recondicionado e n/i.

### Atualização futura

- 166 produtos e 365 referências de fonte consolidadas no stub de atualização.
- Execução atual: agente por prompt.
- Preparação para execução futura: botão no portal admin.
- Campos ausentes permanecem `n_i`; login/captcha exigem intervenção humana.

## Histórico anterior

- v003: ícone de informações com versão, data e autores.
- v002: selo de versão no cabeçalho.
- v001: revisão mobile das barras e filtros do comparativo de TVs.
