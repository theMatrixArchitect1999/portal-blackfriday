# Release notes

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
