# Atualização de fontes do portal

Este diretório ainda não executa coletas automáticas. Ele preserva o mapa necessário para
que um agente atualize o portal futuramente por prompt ou, depois, por um botão no portal
administrativo.

## Arquivos

- `fontes-atualizacao.json`: manifesto versionado com 166 produtos, ofertas, URLs, datas,
  finalidade da coleta e estratégia planejada.
- `fontes-atualizacao-v2.json`: contrato v2 normalizado com providers, canais, fontes,
  produtos, ofertas, reviews, assets e execuções; preparado para validação recorrente.
- `canais-samsung.json`: Samsung Shop e Samsung VIP separados, incluindo login,
  estado da sessão e evidências do que funciona público ou autenticado.
- `sincronizar-dados.mjs`: sincroniza cada `dados.json` com o JSON embutido da página,
  preservando o funcionamento offline.
- `zoom-map.json`: mapa versionado de correspondências manuais exatas entre produtos
  do Zoom e itens do portal. Entradas sem `portalMatch` são apenas demonstrativas; o mapa pode crescer sem limite fixo.
- `atualizar-historico-zoom.mjs`: coleta o histórico de 12 meses do endpoint Zoom,
  limita a uma requisição por segundo, usa cache local, compacta pontos de mudança e
  atualiza somente as correspondências exatas declaradas no mapa.

## Histórico Zoom

1. Testar sem escrever: `node admin/atualizar-historico-zoom.mjs --dry-run`.
2. Atualizar com segurança: `node admin/atualizar-historico-zoom.mjs`.
3. Sincronizar o JSON incorporado: `node admin/sincronizar-dados.mjs`.

Cada `priceHistory` registra `source`, `sourceUrl`, `date`, `currency`, `productId`,
`periodMonths`, `status`, `confidence`, `notes`, pontos, cobertura, mínimo, máximo e
valor atual. A execução não tenta localizar correspondências fuzzy.

## Fluxo atual por prompt

1. Informar a categoria ou os modelos desejados.
2. Ler o manifesto v2 e restringir a coleta às fontes habilitadas ou indicadas.
3. Validar página, login/captcha e região Brasil.
4. Coletar apenas ficha, preço e disponibilidade visíveis.
5. Classificar `sellerType` e `condition`; usar `n_i` quando não houver confirmação.
6. Atualizar `dados.json` e o JSON embutido em `index.html`.
7. Executar `node admin/sincronizar-dados.mjs`.
8. Validar dados, JavaScript, filtros, modal e layout móvel antes de publicar.

O v2 permanece desabilitado como crawler. Nenhum adapter, selector ou execução automática
deve ser habilitado antes de validar o lote completo, seus fixtures, login/captcha e direitos
de imagem.

## Preparação para o portal admin

As fontes usam `enabled: false` e `strategy: manual-browser-then-parser` deliberadamente.
O botão futuro deverá chamar um worker de atualização, nunca expor credenciais no front-end.
Fontes bloqueadas ou que exijam login devem pausar e solicitar ação humana.

## Garantias

- nenhum dado é inventado;
- ausência vira `n/i`;
- ofertas novas, usadas e recondicionadas permanecem separadas;
- toda atualização precisa de URL e data;
- vendedor empresa/pessoa física deve ser confirmado, não deduzido apenas pelo marketplace.

### BenchPromos

- `atualizar-historico-benchpromos.mjs` coleta 30 dias por SKU/slug na API GraphQL pública.
- A série à vista e a série parcelada são mantidas separadas (valores da API em centavos, convertidos para BRL).
- Integração atual: Samsung Odyssey OLED G8 32 LS32FG810SNXZD.

## Contrato técnico de monitores

A página de monitores aceita estes campos opcionais sem exigir migração dos registros atuais:

```json
{
  "resolutionPx": { "width": null, "height": null },
  "ppi": null,
  "pixelDensity": "n/i",
  "macM4": {
    "score": null,
    "label": "n/i",
    "notes": "n/i",
    "recommendedScaling": "n/i",
    "hidpi2x": null,
    "bandwidthCaveat": "n/i",
    "portsCaveat": "n/i"
  }
}
```

Cada loja pode receber `offers` com chaves `pix`, `parcelado` e `amazonPrime`. Cada oferta aceita `price` ou `total`, além de `installments` e `installmentValue` para parcelamento. Arrays com `type` também são aceitos. O PPI exibido é derivado de `resolutionPx` e `displaySize`; o `ppi` fornecido serve apenas como fallback quando a resolução ou a diagonal não estiver disponível. Campos inválidos ou ausentes aparecem como `n/i`; este contrato não autoriza inferir especificações ou preços.
