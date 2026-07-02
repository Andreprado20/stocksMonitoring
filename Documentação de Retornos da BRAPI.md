# Documentação de Retornos da BRAPI

Esse documento tem o papel de mapear o retorno de cada endpoint da API do brAPI.dev, de maneira individual e separada, dos endpoints que sejam pertinentes ao uso da aplicação.


Para evitar redundâncias e repetições, fica registrado antecipadamente que o uso da API é no formato read-only, ou seja, todos os endpoints listados são do método GET. Não há operações de escrita, edição ou exclusão de dados no consumo dessa API, apenas de leitura.

## /stocks/quotes

| **OBS**: Aceita múltiplos tickers em uma mesma requisição

```
{
  "results": [
    {
      "requestedSymbol": "PETR4",
      "symbol": "PETR4",
      "changed": false,
      "data": {
        "shortName": "PETR4",
        "longName": "Petroleo Brasileiro SA Pfd",
        "currency": "BRL",
        "regularMarketPrice": 37.61,
        "regularMarketDayHigh": 37.83,
        "regularMarketDayLow": 37.4,
        "regularMarketDayRange": "37.4 - 37.83",
        "regularMarketChange": -0.19,
        "regularMarketChangePercent": -0.5,
        "regularMarketTime": "2026-07-01T15:25:30.000Z",
        "marketCap": 511702365838,
        "regularMarketVolume": 7256300,
        "regularMarketPreviousClose": 37.61,
        "regularMarketOpen": 37.5,
        "fiftyTwoWeekRange": "29.31 - 50.69",
        "fiftyTwoWeekLow": 29.31,
        "fiftyTwoWeekHigh": 50.69,
        "logourl": "https://icons.brapi.dev/icons/PETR4.svg"
      }
    },
    {
      "requestedSymbol": "VALE3",
      "symbol": "VALE3",
      "changed": false,
      "data": {
        "shortName": "VALE3",
        "longName": "Vale S.A.",
        "currency": "BRL",
        "regularMarketPrice": 78.17,
        "regularMarketDayHigh": 78.92,
        "regularMarketDayLow": 77.04,
        "regularMarketDayRange": "77.04 - 78.92",
        "regularMarketChange": 0.29,
        "regularMarketChangePercent": 0.37,
        "regularMarketTime": "2026-07-01T15:25:30.000Z",
        "marketCap": 324676347629,
        "regularMarketVolume": 5076200,
        "regularMarketPreviousClose": 78.17,
        "regularMarketOpen": 77.09,
        "fiftyTwoWeekRange": "52.37 - 91.62",
        "fiftyTwoWeekLow": 52.37,
        "fiftyTwoWeekHigh": 91.62,
        "logourl": "https://icons.brapi.dev/icons/VALE3.svg"
      }
    }
  ],
  "requestedAt": "2026-07-01T15:25:47.400Z",
  "took": 169
}
```


## /stocks/dividends

```
{
  "results": [
    {
      "requestedSymbol": "PETR4",
      "symbol": "PETR4",
      "changed": false,
      "data": {
        "cashDividends": [
          {
            "assetIssued": "BRPETRACNPR6",
            "paymentDate": "2026-06-22T03:00:00.000Z",
            "rate": 0.01314955,
            "relatedTo": "",
            "approvedOn": null,
            "isinCode": "BRPETRACNPR6",
            "label": "RENDIMENTO",
            "lastDatePrior": "2026-04-22T03:00:00.000Z",
            "remarks": ""
          }
        ],
        "stockDividends": [],
        "subscriptions": []
      }
    }
  ],
  "requestedAt": "2026-07-01T15:58:12.036Z",
  "took": 171
}
```


## /stocks/profile

```
{
  "results": [
    {
      "requestedSymbol": "PETR4",
      "symbol": "PETR4",
      "changed": false,
      "data": {
        "address1": null,
        "address2": null,
        "address3": null,
        "city": null,
        "state": null,
        "zip": null,
        "country": null,
        "phone": null,
        "fax": null,
        "website": "https://petrobras.com.br",
        "industry": "Petróleo e Gás Integrado",
        "industryKey": "petroleo-e-gas-integrado",
        "industryDisp": "Petróleo e Gás Integrado",
        "sector": "Energia",
        "sectorKey": "energia",
        "sectorDisp": "Energia",
        "longBusinessSummary": "A Petróleo Brasileiro S.A. (Petrobras) é uma sociedade de economia mista brasileira, controlada pela União Federal, com ações negociadas na B3 (PETR3/PETR4) e ADRs na NYSE (PBR/PBR.A). Fundada em 1953, a companhia atua de forma integrada na cadeia de óleo, gás e energia, com foco em exploração e produção, refino, logística, comercialização, gás natural e iniciativas de baixo carbono.\n\nNo upstream, a Petrobras concentra ativos em bacias brasileiras, com destaque para o pré-sal, onde opera parte relevante da produção nacional de petróleo e gás. No downstream, mantém parque de refino, infraestrutura de transporte e terminais, além de participação relevante na oferta doméstica de derivados como gasolina, diesel, GLP, querosene de aviação e bunker. A companhia também atua em processamento e comercialização de gás natural, incluindo suprimento para distribuidoras e clientes industriais.\n\nEm posição de mercado, a Petrobras permanece como principal produtora de petróleo do Brasil e um dos maiores grupos integrados de energia da América Latina em escala operacional e financeira. Sua atuação influencia diretamente o abastecimento nacional de combustíveis e gás, a balança comercial energética e investimentos da cadeia de fornecedores no país.\n\nGeograficamente, o núcleo dos ativos e operações está no Brasil, enquanto a comercialização de petróleo e derivados possui alcance internacional por meio de exportações e trading para múltiplos mercados. A estratégia recente combina expansão de produção em ativos de maior retorno (especialmente offshore), otimização do parque de refino e avanço seletivo em soluções de transição energética e descarbonização.",
        "fullTimeEmployees": 41778,
        "companyOfficers": null,
        "twitter": "@petrobras",
        "name": null,
        "startDate": "1953-10-03",
        "description": null,
        "logoUrl": "https://icons.brapi.dev/icons/PETR4.svg",
        "cnpj": "33000167000101",
        "administratorName": null,
        "administratorCnpj": null,
        "administratorAddress": null,
        "administratorAddressNumber": null,
        "administratorAddressComplement": null,
        "administratorDistrict": null,
        "administratorCity": null,
        "administratorState": null,
        "administratorZipCode": null,
        "administratorPhone1": null,
        "administratorPhone2": null,
        "administratorPhone3": null,
        "administratorWebsite": null,
        "administratorEmail": null
      }
    }
  ],
  "requestedAt": "2026-07-01T16:04:52.767Z",
  "took": 3069
}
```

## /stocks/statistics

```
{
  "results": [
    {
      "requestedSymbol": "PETR4",
      "symbol": "PETR4",
      "changed": false,
      "data": {
        "priceHint": null,
        "enterpriseValue": 1116571200000,
        "forwardPE": null,
        "profitMargins": 0.21689811,
        "floatShares": 4410960400,
        "sharesOutstanding": 12888733000,
        "sharesShort": null,
        "sharesShortPriorMonth": null,
        "sharesShortPreviousMonthDate": null,
        "dateShortInterest": null,
        "sharesPercentSharesOut": null,
        "heldPercentInsiders": null,
        "heldPercentInstitutions": null,
        "shortRatio": null,
        "shortPercentOfFloat": null,
        "beta": 0.37282243,
        "impliedSharesOutstanding": null,
        "category": null,
        "bookValue": 34.540943,
        "priceToBook": 1.0943534,
        "fundFamily": null,
        "legalType": null,
        "lastFiscalYearEnd": null,
        "nextFiscalYearEnd": "2026-12-31 00:00:00+00",
        "mostRecentQuarter": "2026-03-31",
        "earningsQuarterlyGrowth": -0.07274065,
        "netIncomeToCommon": 107583000000,
        "trailingEps": 8.347058,
        "forwardEps": null,
        "pegRatio": 0.041134227,
        "lastSplitFactor": null,
        "lastSplitDate": null,
        "enterpriseToRevenue": 2.2417011,
        "enterpriseToEbitda": 4.8360696,
        "52WeekChange": 0.29649365,
        "SandP52WeekChange": null,
        "lastDividendValue": null,
        "lastDividendDate": "2026-06-01",
        "ytdReturn": null,
        "beta3Year": null,
        "totalAssets": null,
        "yield": 0.06,
        "fundInceptionDate": null,
        "threeYearAverageReturn": null,
        "fiveYearAverageReturn": null,
        "morningStarOverallRating": null,
        "morningStarRiskRating": null,
        "annualReportExpenseRatio": null,
        "lastCapGain": null,
        "annualHoldingsTurnover": null,
        "marketCap": 487194100000,
        "trailingPE": 5.0053563,
        "earningsPerShare": 8.347058,
        "dividendYield": 0.06
      }
    }
  ],
  "requestedAt": "2026-07-01T16:06:10.820Z",
  "took": 47
}
```

## /stocks/fiancial-data

```
{
  "results": [
    {
      "requestedSymbol": "PETR4",
      "symbol": "PETR4",
      "changed": false,
      "data": {
        "currentPrice": null,
        "targetHighPrice": null,
        "targetLowPrice": null,
        "targetMeanPrice": null,
        "targetMedianPrice": null,
        "recommendationMean": null,
        "recommendationKey": null,
        "numberOfAnalystOpinions": null,
        "totalCash": 47600000000,
        "totalCashPerShare": 3.6931481,
        "ebitda": 230884000000,
        "totalDebt": 676977000000,
        "quickRatio": 0.48622373,
        "currentRatio": 0.74290836,
        "totalRevenue": 498091000000,
        "debtToEquity": 1.5206507,
        "revenuePerShare": null,
        "returnOnAssets": 0.08670072,
        "returnOnEquity": 0.24267222,
        "grossProfits": 235891000000,
        "freeCashflow": 80740000000,
        "operatingCashflow": 194970000000,
        "earningsGrowth": 1.2168349,
        "revenueGrowth": 0.0037057786,
        "earningsGrowthAnnual": 2.0084958,
        "revenueGrowthAnnual": 0.013691123,
        "grossMargins": 0.47359017,
        "ebitdaMargins": 0.46353778,
        "operatingMargins": 0.28881872,
        "profitMargins": 0.21689811,
        "financialCurrency": null
      }
    }
  ],
  "requestedAt": "2026-07-01T16:08:12.488Z",
  "took": 406
}
```

## /stocks/balance-sheet

```
{
  "results": [
    {
      "requestedSymbol": "PETR4",
      "symbol": "PETR4",
      "changed": false,
      "data": [
        {
          "type": "yearly",
          "endDate": "2025-12-31",
          "cash": 35608000000,
          "shortTermInvestments": 15000001000,
          "netReceivables": 25461000000,
          "inventory": 45173000000,
          "otherCurrentAssets": 7637000000,
          "totalCurrentAssets": 140026000000,
          "longTermInvestments": 3024000000,
          "propertyPlantEquipment": 924624000000,
          "otherAssets": null,
          "totalAssets": 1223389000000,
          "accountsPayable": null,
          "shortLongTermDebt": null,
          "otherCurrentLiab": null,
          "longTermDebt": null,
          "otherLiab": null,
          "totalCurrentLiabilities": null,
          "totalLiab": 805802000000,
          "commonStock": null,
          "retainedEarnings": 0,
          "treasuryStock": null,
          "otherStockholderEquity": null,
          "totalStockholderEquity": null,
          "netTangibleAssets": null,
          "goodWill": null,
          "intangibleAssets": 13885000000,
          "deferredLongTermAssetCharges": null,
          "deferredLongTermLiab": null,
          "minorityInterest": 1800999900,
          "capitalSurplus": null,
          "financialAssets": null,
          "centralBankCompulsoryDeposit": null,
          "financialAssetsMeasuredAtFairValueThroughProfitOrLoss": null,
          "currentAndDeferredTaxes": null,
          "investments": null,
          "financialAssetsFVThroughOCI": null,
          "financialAssetsAtAmortizedCost": null,
          "accountsReceivableFromClients": 0,
          "otherAccountsReceivable": 0,
          "biologicalAssets": 0,
          "taxesToRecover": 11147000000,
          "prepaidExpenses": 0,
          "longTermAssets": 1083363000000,
          "longTermRealizableAssets": 141830000000,
          "longTermReceivables": 4683000000,
          "longTermAccountsReceivableFromClients": 0,
          "longTermInventory": 0,
          "longTermBiologicalAssets": 0,
          "longTermDeferredTaxes": 34965000000,
          "longTermPrepaidExpenses": 0,
          "creditsWithRelatedParties": 0,
          "shareholdings": 0,
          "investmentProperties": 0,
          "otherLongTermReceivables": 0,
          "otherNonCurrentAssets": 106557000000,
          "creditsFromOperations": null,
          "insuranceAndReinsurance": null,
          "complementaryPension": null,
          "securitiesAndCreditsReceivable": null,
          "otherValuesAndAssets": null,
          "compulsoryLoansAndDeposits": null,
          "deferredSellingExpenses": null,
          "nonCurrentAssets": null,
          "longTermFinancialInvestmentsMeasuredAtFairValueThroughIncome": null,
          "financialInvestmentsFVThroughOCI": null,
          "financialInvestmentsMeasuredAtAmortizedCost": null,
          "intangibleAsset": null,
          "deferredTaxes": null,
          "capitalization": null,
          "otherOperations": null,
          "financialLiabilitiesMeasuredAtFairValueThroughIncome": null,
          "financialLiabilitiesAtAmortizedCost": null,
          "provisions": 21934000000,
          "taxLiabilities": null,
          "otherLiabilities": null,
          "shareholdersEquity": 417587000000,
          "controllerShareholdersEquity": null,
          "nonControllingShareholdersEquity": null,
          "realizedShareCapital": 205432000000,
          "capitalReserves": 3105999900,
          "revaluationReserves": 0,
          "profitReserves": 158278000000,
          "accumulatedProfitsOrLosses": null,
          "equityValuationAdjustments": 0,
          "cumulativeConversionAdjustments": 0,
          "otherComprehensiveResults": 48970000000,
          "currentLiabilities": 198368000000,
          "socialAndLaborObligations": 15236000000,
          "providers": 40948000000,
          "nationalSuppliers": 0,
          "foreignSuppliers": 0,
          "taxObligations": 7110000000,
          "loansAndFinancing": 67253000000,
          "loansAndFinancingInNationalCurrency": 0,
          "loansAndFinancingInForeignCurrency": 0,
          "debentures": 0,
          "leaseFinancing": 55226000000,
          "otherObligations": 45321000000,
          "otherCurrentLiabilities": 566000000,
          "nonCurrentLiabilities": 607434000000,
          "longTermLoansAndFinancing": 316772000000,
          "longTermLoansAndFinancingInNationalCurrency": 0,
          "longTermLoansAndFinancingInForeignCurrency": 0,
          "longTermDebentures": 0,
          "longTermLeaseFinancing": 183310000000,
          "otherLongTermObligations": 3168000000,
          "longTermProvisions": 252529000000,
          "otherNonCurrentLiabilities": 0,
          "profitsAndRevenuesToBeAppropriated": 0,
          "debitsFromOperations": null,
          "debitsFromInsuranceAndReinsurance": null,
          "debitsFromComplementaryPension": null,
          "thirdPartyDeposits": null,
          "technicalProvisions": null,
          "otherDebits": null,
          "longTermLiabilities": null,
          "longTermAccountsPayable": null,
          "longTermDebitsFromOperations": null,
          "longTermTechnicalProvisions": null,
          "longTermInsuranceAndReinsurance": null,
          "longTermComplementaryPension": null,
          "longTermCapitalization": null,
          "otherLongTermProvisions": null,
          "debitsFromCapitalization": null,
          "debitsFromOtherOperations": null,
          "otherProvisions": null,
          "advanceForFutureCapitalIncrease": null
        }
      ]
    }
  ],
  "requestedAt": "2026-07-01T16:12:02.668Z",
  "took": 1758
}
```

## /stocks/cash-flow

```
{
  "results": [
    {
      "requestedSymbol": "PETR4",
      "symbol": "PETR4",
      "changed": false,
      "data": [
        {
          "type": "yearly",
          "endDate": "2025-12-31",
          "operatingCashFlow": 200333000000,
          "incomeFromOperations": 253975000000,
          "netIncomeBeforeTaxes": null,
          "adjustmentsToProfitOrLoss": null,
          "changesInAssetsAndLiabilities": -25534000000,
          "otherOperatingActivities": -28108000000,
          "cashGeneratedInOperations": null,
          "investmentCashFlow": -86114000000,
          "financingCashFlow": -97122000000,
          "exchangeVariationWithoutCash": null,
          "foreignExchangeRateWithoutCash": -1743000100,
          "increaseOrDecreaseInCash": 15354000000,
          "initialCashBalance": 20254000000,
          "finalCashBalance": 35608000000,
          "freeCashFlow": 114219000000
        }
      ]
    }
  ],
  "requestedAt": "2026-07-01T16:15:03.400Z",
  "took": 161
}
```

## /tickers

Esse endpoint será usado para listar os ativos disponíveis na API para serem adicionados pelo usuário na plataforma. O estado inicial de ativos será determinado em código, e esse endpoint estará dispon~ivel para mapear novas opções de ativos para serem adicionados pelo usuário.

| **OBS**: Endpoint retorna lista muito longa, portanto a requisição deve ser paginada com os parâmetros `limit` e `page`.

```
{
  "results": [
    {
      "symbol": "BBDC4",
      "name": "BCO BRADESCO S.A.",
      "longName": "Banco Bradesco SA Pfd",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Finance",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/BBDC4.svg",
      "quote": {
        "lastPrice": 18.13,
        "changePercent": 0.17,
        "volume": 27103000,
        "marketCap": 178863395155
      }
    },
    {
      "symbol": "NATU3",
      "name": "NATURA COSMETICOS S.A.",
      "longName": "Natura Cosmeticos SA",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Consumer Non-Durables",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/BRAPI.svg",
      "quote": {
        "lastPrice": 8.57,
        "changePercent": -1.83,
        "volume": 27018300,
        "marketCap": 11998200407
      }
    },
    {
      "symbol": "B3SA3",
      "name": "B3 S.A. - BRASIL. BOLSA. BALCÃO",
      "longName": "B3 SA - Brasil, Bolsa, Balcao",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Finance",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/B3SA3.svg",
      "quote": {
        "lastPrice": 14.56,
        "changePercent": 0.21,
        "volume": 21251800,
        "marketCap": 70593904376
      }
    },
    {
      "symbol": "CSAN3",
      "name": "COSAN S.A.",
      "longName": "Cosan S.A.",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Utilities",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/CSAN3.svg",
      "quote": {
        "lastPrice": 3.6,
        "changePercent": -2.7,
        "volume": 15234100,
        "marketCap": 14647102386
      }
    },
    {
      "symbol": "ITUB4",
      "name": "ITAU UNIBANCO HOLDING S.A.",
      "longName": "Itau Unibanco Holding SA Pfd",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Finance",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/ITUB4.svg",
      "quote": {
        "lastPrice": 42.67,
        "changePercent": 1.16,
        "volume": 14398700,
        "marketCap": 475831645162
      }
    },
    {
      "symbol": "BEEF3",
      "name": "MINERVA S.A.",
      "longName": "Minerva S.A.",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Distribution Services",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/BEEF3.svg",
      "quote": {
        "lastPrice": 3.55,
        "changePercent": -4.31,
        "volume": 11786000,
        "marketCap": 3641684318
      }
    },
    {
      "symbol": "COGN3",
      "name": "COGNA EDUCAÇÃO S.A.",
      "longName": "Cogna Educacao S.A.",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Commercial Services",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/COGN3.svg",
      "quote": {
        "lastPrice": 2.3,
        "changePercent": 2.22,
        "volume": 11466800,
        "marketCap": 4637788879
      }
    },
    {
      "symbol": "MGLU3",
      "name": "MAGAZINE LUIZA S.A.",
      "longName": "Magazine Luiza S.A.",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Retail Trade",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/MGLU3.svg",
      "quote": {
        "lastPrice": 4.56,
        "changePercent": -2.56,
        "volume": 10817900,
        "marketCap": 3298748038
      }
    },
    {
      "symbol": "ITSA4",
      "name": "ITAUSA S.A.",
      "longName": "Itausa SA Non-Cum Perp Pfd Registered Shs",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Finance",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/BRAPI.svg",
      "quote": {
        "lastPrice": 13.48,
        "changePercent": 0.75,
        "volume": 10262800,
        "marketCap": 150620394841
      }
    },
    {
      "symbol": "RAIZ4",
      "name": "RAIZEN S.A.",
      "longName": "Raizen SA Non-Cum Perp Pfd Registered Shs",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Retail Trade",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/RAIZ4.svg",
      "quote": {
        "lastPrice": 0.4,
        "changePercent": 5.26,
        "volume": 10173300,
        "marketCap": 3933953551
      }
    },
    {
      "symbol": "ROXO34",
      "name": "ROXO34",
      "longName": "Nu Holdings Ltd. Shs -A- Sponsored Brazilian Depositary Receipt Repr 0.16667 Sh -A-",
      "assetType": "bdr",
      "subType": "bdr",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Finance",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/BRAPI.svg",
      "quote": {
        "lastPrice": 11.94,
        "changePercent": 4.74,
        "volume": 10134865,
        "marketCap": 336813299201.2448
      }
    },
    {
      "symbol": "VAMO3",
      "name": "VAMOS LOCAÇÃO DE CAMINHÕES. MÁQUINAS E EQUIP. S.A.",
      "longName": "Vamos Locacao de Caminhoes, Maquinas e Equipamentos SA",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Finance",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/VAMO3.svg",
      "quote": {
        "lastPrice": 2.76,
        "changePercent": -1.78,
        "volume": 9745500,
        "marketCap": 3385195131
      }
    },
    {
      "symbol": "CPLE3",
      "name": "CIA PARANAENSE DE ENERGIA - COPEL",
      "longName": "Companhia Paranaense de Energia",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Utilities",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/CPLE3.svg",
      "quote": {
        "lastPrice": 14.84,
        "changePercent": -1.2,
        "volume": 9052100,
        "marketCap": 44610468469
      }
    },
    {
      "symbol": "BBSE3",
      "name": "BB SEGURIDADE PARTICIPAÇÕES S.A.",
      "longName": "BB Seguridade Participacoes SA",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Finance",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/BBSE3.svg",
      "quote": {
        "lastPrice": 37.92,
        "changePercent": -3.19,
        "volume": 8785400,
        "marketCap": 75914846531
      }
    },
    {
      "symbol": "CXSE3",
      "name": "CAIXA SEGURIDADE PARTICIPAÇÕES S.A.",
      "longName": "Caixa Seguridade Participacoes SA",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Finance",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/CXSE3.svg",
      "quote": {
        "lastPrice": 19.5,
        "changePercent": -1.07,
        "volume": 8738200,
        "marketCap": 59129997253
      }
    },
    {
      "symbol": "PETR4",
      "name": "PETROLEO BRASILEIRO S.A. PETROBRAS",
      "longName": "Petroleo Brasileiro SA Pfd",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Energy Minerals",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/PETR4.svg",
      "quote": {
        "lastPrice": 37.76,
        "changePercent": -0.11,
        "volume": 8634500,
        "marketCap": 511702365838
      }
    },
    {
      "symbol": "POMO4",
      "name": "MARCOPOLO S.A.",
      "longName": "Marcopolo SA Pfd",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Producer Manufacturing",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/BRAPI.svg",
      "quote": {
        "lastPrice": 5.89,
        "changePercent": -1.67,
        "volume": 8459900,
        "marketCap": 7296712330
      }
    },
    {
      "symbol": "ABEV3",
      "name": "AMBEV S.A.",
      "longName": "Ambev SA",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Consumer Non-Durables",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/ABEV3.svg",
      "quote": {
        "lastPrice": 16.32,
        "changePercent": 0.18,
        "volume": 7586500,
        "marketCap": 256720074096
      }
    },
    {
      "symbol": "CMIG4",
      "name": "CIA ENERGETICA DE MINAS GERAIS - CEMIG",
      "longName": "Companhia Energetica de Minas Gerais SA Pfd",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Utilities",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/CMIG4.svg",
      "quote": {
        "lastPrice": 10.76,
        "changePercent": -1.01,
        "volume": 6668400,
        "marketCap": 35625220461
      }
    },
    {
      "symbol": "BBAS3",
      "name": "BCO BRASIL S.A.",
      "longName": "Banco do Brasil S.A.",
      "assetType": "stock",
      "subType": "stock",
      "exchange": "B3",
      "currency": "BRL",
      "sector": "Finance",
      "isActive": true,
      "logoUrl": "https://icons.brapi.dev/icons/BBAS3.svg",
      "quote": {
        "lastPrice": 19.87,
        "changePercent": -0.2,
        "volume": 5824500,
        "marketCap": 113861633776
      }
    }
  ],
  "indexes": [
    {
      "symbol": "^BVSP",
      "name": "IBOVESPA",
      "exchange": "B3",
      "assetType": "index"
    },
    {
      "symbol": "IFIX.SA",
      "name": "Índice de Fundos Imobiliários",
      "exchange": "B3",
      "assetType": "index"
    }
  ],
  "facets": {
    "sectors": [
      "Retail Trade",
      "Energy Minerals",
      "Health Services",
      "Utilities",
      "Finance",
      "Consumer Services",
      "Consumer Non-Durables",
      "Non-Energy Minerals",
      "Commercial Services",
      "Distribution Services",
      "Transportation",
      "Technology Services",
      "Process Industries",
      "Communications",
      "Producer Manufacturing",
      "Miscellaneous",
      "Electronic Technology",
      "Industrial Services",
      "Health Technology",
      "Consumer Durables"
    ],
    "assetTypes": [
      "stock",
      "fund",
      "bdr"
    ],
    "subTypes": [
      "stock",
      "unit",
      "fii",
      "etf",
      "fi-infra",
      "fi-agro",
      "fip",
      "fidc",
      "bdr"
    ]
  },
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalItems": 2301,
    "totalPages": 116,
    "hasNextPage": true
  },
  "requestedAt": "2026-07-01T16:15:49.093Z",
  "took": 185
}
```