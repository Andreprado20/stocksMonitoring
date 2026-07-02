/**
 * API client singleton wrapper for HTML retrieving
 */

export interface FlatValues {
  "Cotação": number;
  "VPA": number;
  "LPA": number;
  "ROE": string;
  "Payout": string;
  "Dívida Líquida / Patrimônio": number;
  "Margem Líquida": string;
}

export interface ApiResponse {
  ticker: string;
  empresa: string;
  flatValues: FlatValues;
}

class ApiClient {
  private static instance: ApiClient;

  private constructor() { }

  /**
   * Get the singleton instance of ApiClient
   */
  public static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient();
    }
    return ApiClient.instance;
  }

  public normalize(valueString: string): string | number {
    valueString = valueString.trim();
    if (valueString.endsWith('%')) {
      return valueString.replace(",", ".").replace(/\s+/g, '');
    } else {
      const parsed = parseFloat(valueString.replace(",", ".").replace(/\s+/g, ''));
      return isNaN(parsed) ? valueString : parsed;
    }
  }

  private async getHtmlResponse(tickerSymbol: string): Promise<string> {
    const parsedTicker = tickerSymbol.toLowerCase();
    let htmlContent: string;
    try {
      let origin = "";
      if (typeof window !== "undefined") {
        origin = window.location.origin;
      } else {
        origin = `http://localhost:${process.env.PORT || 3000}`;
      }
      const fullURL = `${origin}/api/proxy?ticker=${parsedTicker}&_t=${Date.now()}`;
      console.log(`Fetching from proxy: ${fullURL}`);
      const response = await fetch(fullURL, { cache: "no-store" });
      htmlContent = await response.text();
      return htmlContent;
    } catch (err) {
      console.log("Erro ao buscar resposta em HTML: ", err)
      return ""
    }
  }

  public async mountResponseObject(tickerSymbol: string): Promise<ApiResponse> {
    const fetchedHtml = await this.getHtmlResponse(tickerSymbol);

    const cellPattern: RegExp = /<div class="cell"\s*[^>]*>[\s\S]*?<span class="d-flex justify-content-between[^>]*>\s*([\s\S]*?)\s*<i[\s\S]*?<div class="value[^>]*>\s*<span>\s*([\s\S]*?)\s*<\/span>/g;

    const allowedLabels = new Set(["VPA", "LPA", "ROE", "Payout", "Dívida Líquida / Patrimônio", "Margem Líquida"]);

    let jsonResponse: ApiResponse = {
      ticker: "",
      empresa: "",
      flatValues: {
        "Cotação": 0,
        "VPA": 0,
        "LPA": 0,
        "ROE": "",
        "Payout": "",
        "Dívida Líquida / Patrimônio": 0,
        "Margem Líquida": ""
      }
    };
    let match: RegExpExecArray | null;
    while ((match = cellPattern.exec(fetchedHtml)) !== null) {
      const label = match[1].trim();
      const value = match[2].trim();
      if (allowedLabels.has(label)) {
        const key = label as keyof FlatValues;
        const normalized = this.normalize(value);

        if (key === "VPA" || key === "LPA" || key === "Dívida Líquida / Patrimônio" || key === "Cotação") {
          jsonResponse.flatValues[key] = normalized as number;
        } else {
          jsonResponse.flatValues[key] = normalized as string;
        }
      }
    }

    const cotacaoPattern: RegExp = /class="_card cotacao"[\s\S]*?class="value"\s*>\s*R\$\s*([\d,.-]+)[\s\S]*?class="daily-variation-badge\s+daily-variation-badge--(positive|negative)"[^>]*>([\s\S]*?)<\/span>/;
    const cotacaoMatch: RegExpExecArray | null = cotacaoPattern.exec(fetchedHtml);
    if (cotacaoMatch) {
      const priceVal = cotacaoMatch[1].trim();
      jsonResponse.flatValues['Cotação'] = this.normalize(priceVal) as number;
    }

    const titlePattern = /<title>\s*([^-<]+)\s*-\s*([^-<]+)/i;
    const titleMatch = titlePattern.exec(fetchedHtml);
    if (titleMatch) {
      jsonResponse.ticker = titleMatch[1].trim();
      jsonResponse.empresa = titleMatch[2].trim();
    }
    console.log(`Full Mounted JSON: ${JSON.stringify(jsonResponse, null, 2)}`);
    return jsonResponse;
  }
}
// Export the singleton instance
export const api = ApiClient.getInstance();
