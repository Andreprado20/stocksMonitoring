export interface Stock {
  empresa: string;
  ticker: string;
  preco_atual: number | null;
  vpa: number | null;
  lpa: number | null;
  payout: number | null;
  divida_liquida_patrimonio: number | null;
  margem_liquida: number | null;
  roe?: number | null;
  isLive?: boolean;
}

export interface PopularTicker {
  ticker: string;
  name: string;
}

export const INITIAL_STOCKS: Stock[] = [
  {
    "empresa": "BTG Pactual",
    "ticker": "BPAC11",
    "preco_atual": 50.75,
    "vpa": 19.15,
    "lpa": 4.45,
    "payout": 0.2804,
    "divida_liquida_patrimonio": null,
    "margem_liquida": 0.2506
  },
  {
    "empresa": "Banco do Brasil",
    "ticker": "BBAS3",
    "preco_atual": 19.55,
    "vpa": 33.45,
    "lpa": 2.21,
    "payout": 0.2493,
    "divida_liquida_patrimonio": null,
    "margem_liquida": 0.0388
  },
  {
    "empresa": "Copasa",
    "ticker": "CSMG3",
    "preco_atual": 57.55,
    "vpa": 23.06,
    "lpa": 3.56,
    "payout": 0.6401,
    "divida_liquida_patrimonio": 0.78,
    "margem_liquida": 0.1614
  },
  {
    "empresa": "BTG Pactual",
    "ticker": "BPAC3",
    "preco_atual": 21.91,
    "vpa": 6.38,
    "lpa": 1.48,
    "payout": 0.2804,
    "divida_liquida_patrimonio": null,
    "margem_liquida": 0.2506
  },
  {
    "empresa": "Petro Rio S.A",
    "ticker": "PRIO3",
    "preco_atual": 56.89,
    "vpa": 30.52,
    "lpa": 2.97,
    "payout": 0.0,
    "divida_liquida_patrimonio": 0.91,
    "margem_liquida": 0.1465
  },
  {
    "empresa": "Banco Itaú",
    "ticker": "ITUB4",
    "preco_atual": 40.53,
    "vpa": 19.02,
    "lpa": 4.17,
    "payout": 0.7367,
    "divida_liquida_patrimonio": null,
    "margem_liquida": 0.1183
  },
  {
    "empresa": "Valid",
    "ticker": "VLID3",
    "preco_atual": 17.14,
    "vpa": 20.95,
    "lpa": 2.98,
    "payout": 0.5836,
    "divida_liquida_patrimonio": 0.04,
    "margem_liquida": 0.1213
  },
  {
    "empresa": "IRB Brasil Resseguros",
    "ticker": "IRBR3",
    "preco_atual": 51.7,
    "vpa": 64.94,
    "lpa": 4.28,
    "payout": 0.2194,
    "divida_liquida_patrimonio": -0.9,
    "margem_liquida": 0.0708
  },
  {
    "empresa": "JHSF",
    "ticker": "JHSF3",
    "preco_atual": 10.5,
    "vpa": 10.33,
    "lpa": 2.8,
    "payout": 0.2142,
    "divida_liquida_patrimonio": 0.16,
    "margem_liquida": 0.5301
  },
  {
    "empresa": "Banco ABC Brasil",
    "ticker": "ABCB4",
    "preco_atual": 24.28,
    "vpa": 27.43,
    "lpa": 4.05,
    "payout": 0.6466,
    "divida_liquida_patrimonio": null,
    "margem_liquida": 0.1279
  },
  {
    "empresa": "WEG",
    "ticker": "WEGE3",
    "preco_atual": 45.83,
    "vpa": 4.23,
    "lpa": 1.5,
    "payout": 0.6071,
    "divida_liquida_patrimonio": -0.19,
    "margem_liquida": 0.1564
  },
  {
    "empresa": "Vitru Educação",
    "ticker": "VTRU3",
    "preco_atual": 13.41,
    "vpa": 24.84,
    "lpa": 7.44,
    "payout": 0.0029,
    "divida_liquida_patrimonio": 0.39,
    "margem_liquida": 0.4863
  },
  {
    "empresa": "Vivara",
    "ticker": "VIVA3",
    "preco_atual": 21.14,
    "vpa": 12.83,
    "lpa": 2.48,
    "payout": 0.2811,
    "divida_liquida_patrimonio": 0.07,
    "margem_liquida": 0.19
  },
  {
    "empresa": "Wiz",
    "ticker": "WIZC3",
    "preco_atual": 7.5,
    "vpa": 4.3,
    "lpa": 1.21,
    "payout": 0.2061,
    "divida_liquida_patrimonio": -0.01,
    "margem_liquida": 0.1443
  },
  {
    "empresa": "Petrobrás",
    "ticker": "PETR4",
    "preco_atual": 38.45,
    "vpa": 34.54,
    "lpa": 8.35,
    "payout": 0.3898,
    "divida_liquida_patrimonio": 0.73,
    "margem_liquida": 0.216
  },
  {
    "empresa": "Technos",
    "ticker": "TECN3",
    "preco_atual": 8.62,
    "vpa": 7.19,
    "lpa": 1.21,
    "payout": 0.2042,
    "divida_liquida_patrimonio": 0.04,
    "margem_liquida": 0.1521
  },
  {
    "empresa": "Grupo Jereissati",
    "ticker": "IGTI3",
    "preco_atual": 3.2,
    "vpa": 3.43,
    "lpa": 0.59,
    "payout": 0.2801,
    "divida_liquida_patrimonio": 0.25,
    "margem_liquida": 0.4851
  }
];

// Map of all static values as a fallback if the API or token is not working
export const STOCK_FALLBACKS: Record<string, Stock> = INITIAL_STOCKS.reduce<Record<string, Stock>>((acc, stock) => {
  acc[stock.ticker.toUpperCase()] = stock;
  return acc;
}, {});

// List of popular B3 stock tickers for search/dropdown
export const POPULAR_B3_TICKERS: PopularTicker[] = [
  { ticker: "VALE3", name: "Vale S.A." },
  { ticker: "PETR4", name: "Petróleo Brasileiro S.A. - Petrobras" },
  { ticker: "ITUB4", name: "Itaú Unibanco Holding S.A." },
  { ticker: "BBDC4", name: "Banco Bradesco S.A." },
  { ticker: "BBAS3", name: "Banco do Brasil S.A." },
  { ticker: "ABEV3", name: "Ambev S.A." },
  { ticker: "WEGE3", name: "WEG S.A." },
  { ticker: "MGLU3", name: "Magazine Luiza S.A." },
  { ticker: "ITSAs", name: "Itaúsa S.A." },
  { ticker: "SANB11", name: "Banco Santander (Brasil) S.A." },
  { ticker: "RENT3", name: "Localiza Rent a Car S.A." },
  { ticker: "SUZB3", name: "Suzano S.A." },
  { ticker: "GGBR4", name: "Gerdau S.A." },
  { ticker: "BPAC11", name: "Banco BTG Pactual S.A." },
  { ticker: "BPAC3", name: "Banco BTG Pactual S.A. (Ord)" },
  { ticker: "CSMG3", name: "Companhia de Saneamento de Minas Gerais - Copasa" },
  { ticker: "PRIO3", name: "Petro Rio S.A." },
  { ticker: "VLID3", name: "Valid Soluções S.A." },
  { ticker: "IRBR3", name: "IRB Brasil Resseguros S.A." },
  { ticker: "JHSF3", name: "JHSF Participações S.A." },
  { ticker: "ABCB4", name: "Banco ABC Brasil S.A." },
  { ticker: "VTRU3", name: "Vitru Educação S.A." },
  { ticker: "VIVA3", name: "Vivara Participações S.A." },
  { ticker: "WIZC3", name: "Wiz Co Participações S.A." },
  { ticker: "TECN3", name: "Technos S.A." },
  { ticker: "IGTI3", name: "Iguatemi S.A." },
  { ticker: "LREN3", name: "Lojas Renner S.A." },
  { ticker: "JBSS3", name: "JBS S.A." },
  { ticker: "ELET3", name: "Centrais Elétricas Brasileiras S.A. - Eletrobras" },
  { ticker: "CCRO3", name: "CCR S.A." },
  { ticker: "RADL3", name: "Raia Drogasil S.A." },
  { ticker: "EGIE3", name: "Engie Brasil Energia S.A." },
  { ticker: "CPLE6", name: "Companhia Paranaense de Energia - Copel" },
  { ticker: "EQTL3", name: "Equatorial Energia S.A." },
  { ticker: "TAEE11", name: "Transmissora Aliança de Energia Elétrica S.A. - Taesa" },
  { ticker: "CSAN3", name: "Cosan S.A." },
  { ticker: "UGPA3", name: "Ultrapar Participações S.A." },
  { ticker: "B3SA3", name: "B3 S.A. - Brasil, Bolsa, Balcão" },
  { ticker: "VBBR3", name: "Vibra Energia S.A." },
  { ticker: "KLBN11", name: "Klabin S.A." },
  { ticker: "BRFS3", name: "BRF S.A." },
  { ticker: "CMIG4", name: "Companhia Energética de Minas Gerais - Cemig" },
  { ticker: "SBSP3", name: "Companhia de Saneamento Básico do Estado de São Paulo - Sabesp" },
  { ticker: "HYPE3", name: "Hypera S.A." },
  { ticker: "CPFE3", name: "CPFL Energia S.A." },
  { ticker: "TIMS3", name: "TIM S.A." },
  { ticker: "BBSE3", name: "BB Seguridade Participações S.A." },
  { ticker: "ASAI3", name: "Sendas Distribuidora S.A. - Assaí" },
  { ticker: "GNDI3", name: "Notre Dame Intermédica Participações S.A." },
  { ticker: "COGN3", name: "Cogna Educação S.A." },
  { ticker: "YDUQ3", name: "YDUQS Participações S.A." },
  { ticker: "CYRE3", name: "Cyrela Brazil Realty S.A." },
  { ticker: "MRVE3", name: "MRV Engenharia e Participações S.A." },
  { ticker: "CIEL3", name: "Cielo S.A." },
  { ticker: "CSNA3", name: "Companhia Siderúrgica Nacional" },
  { ticker: "USIM5", name: "Usiminas S.A." },
  { ticker: "EMBR3", name: "Embraer S.A." },
  { ticker: "FLRY3", name: "Fleury S.A." },
  { ticker: "GOLL4", name: "Gol Linhas Aéreas Inteligentes S.A." },
  { ticker: "AZUL4", name: "Azul S.A." },
  { ticker: "MULT3", name: "Multiplan Empreendimentos Imobiliários S.A." },
  { ticker: "ALOS3", name: "Allos S.A." },
  { ticker: "BBDC3", name: "Banco Bradesco S.A. (Ord)" },
  { ticker: "VALE5", name: "Vale S.A. Preferred" }
];
