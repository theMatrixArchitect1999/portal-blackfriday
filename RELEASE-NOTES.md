# Release notes

## Backlog de próximas versões

### Datas e rastreabilidade

- [ ] Exibir a última atualização com data e hora, incluindo fuso de Brasília, em todas as categorias e no portal.
- [ ] Manter timestamps separados para coleta das fichas, preços e ofertas.

### Canais Samsung

- [ ] Tratar Samsung Shop e Samsung VIP como canais distintos, com tags próprias.
- [ ] Registrar promoções, cupons, condições, CNPJ/vendedor, condição do produto e elegibilidade de cada canal.
- [ ] Se Samsung VIP exigir autenticação ou área restrita, pausar e solicitar que o usuário entre com o login; não pedir senha, código ou token no chat.

### Celulares

- [ ] Criar categoria de celulares.
- [ ] Separar e filtrar modelos dobráveis/foldables.
- [ ] Mapear celulares compactos, altos, largos e com proporções de tela/tela externa diferentes.
- [ ] Considerar modelos Huawei futuros e de fora do Brasil, identificando explicitamente mercado, sistema operacional, origem da oferta e ausência/presença de GMS.
- [ ] Incluir chips, sistema, RAM, armazenamento, câmeras, bateria, carregamento, dimensões, peso, formatos e preços.
- [ ] Distinguir lançamento global/importação/oferta local sem inventar garantia ou suporte.

### Tablets

- [ ] Criar categoria de tablets.
- [ ] Incluir iPad mini, demais iPads, tablets Huawei (inclusive compactos), Xiaomi, Redmi e outras marcas relevantes.
- [ ] Criar filtros por marca, tamanho, proporção, painel, sistema, chip/processador, RAM, armazenamento, caneta, teclado, conectividade, bateria e preço.
- [ ] Exibir tags e fichas dos chips/componentes, além de disponibilidade Brasil/global e condição/vendedor da oferta.

### E-readers

- [ ] Implementar categoria completa de e-readers.
- [ ] Incluir comparativos de tela, iluminação, tamanho, resolução, formato aberto/fechado, resistência à água, áudio, caneta, peso, bateria, armazenamento, loja/ecossistema e preço.
- [ ] Aplicar Home, ficha técnica por ícone, tags, filtros, vendedor/condição, fontes e relação de atualização do crawler.

### Critérios transversais pendentes

- [ ] Atualizar o manifesto `admin/fontes-atualizacao.json` ao criar cada categoria.
- [ ] Manter URLs oficiais globais e locais separadas.
- [ ] Preservar `n_i` para dados ausentes e separar ofertas nova/usada/recondicionada.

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
