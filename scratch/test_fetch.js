const path = require('path');
const fs = require('fs');

// Simple .env parser
function loadEnv() {
  try {
    const envPath = path.resolve(__dirname, '../.env');
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf8');
      const lines = content.split('\n');
      for (const line of lines) {
        const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
        if (match) {
          const key = match[1];
          let value = match[2] || '';
          if (value.startsWith('"') && value.endsWith('"')) {
            value = value.substring(1, value.length - 1);
          } else if (value.startsWith("'") && value.endsWith("'")) {
            value = value.substring(1, value.length - 1);
          }
          process.env[key] = value.trim();
        }
      }
    }
  } catch (err) {
    console.error("Failed to load .env manually:", err);
  }
}

loadEnv();

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";
console.log("NEXT_PUBLIC_API_BASE_URL from .env:", baseUrl);

function normalize(valueString) {
  valueString = valueString.trim();
  if (valueString.endsWith('%')) {
    return valueString.replace(",", ".").replace(/\s+/g, '');
  } else {
    const parsed = parseFloat(valueString.replace(",", ".").replace(/\s+/g, ''));
    return isNaN(parsed) ? valueString : parsed;
  }
}

async function getHtmlResponse(tickerSymbol) {
  const parsedTicker = tickerSymbol.toLowerCase();
  try {
    const separator = baseUrl.includes("?") ? "&" : "?";
    const fullURL = `${baseUrl}${parsedTicker}${separator}_t=${Date.now()}`;
    console.log(`Fetching URL: ${fullURL}`);
    const response = await fetch(fullURL);
    console.log(`Response status: ${response.status} ${response.statusText}`);
    const htmlContent = await response.text();
    console.log(`HTML length: ${htmlContent.length} characters`);
    return htmlContent;
  } catch (err) {
    console.error("Error in getHtmlResponse:", err);
    return "";
  }
}

async function test(ticker) {
  const fetchedHtml = await getHtmlResponse(ticker);
  if (!fetchedHtml) {
    console.log("Failed to retrieve HTML.");
    return;
  }

  const cellPattern = /<div class="cell"\s*[^>]*>[\s\S]*?<span class="d-flex justify-content-between[^>]*>\s*([\s\S]*?)\s*<i[\s\S]*?<div class="value[^>]*>\s*<span>\s*([\s\S]*?)\s*<\/span>/g;
  const allowedLabels = new Set(["VPA", "LPA", "ROE", "Payout", "Dívida Líquida / Patrimônio", "Margem Líquida"]);

  const flatValues = {
    "Cotação": 0,
    "VPA": 0,
    "LPA": 0,
    "ROE": "",
    "Payout": "",
    "Dívida Líquida / Patrimônio": 0,
    "Margem Líquida": ""
  };

  let match;
  let matchesCount = 0;
  while ((match = cellPattern.exec(fetchedHtml)) !== null) {
    const label = match[1];
    const value = match[2];
    matchesCount++;
    console.log(`Regex Match raw: label="${label}", value="${value}"`);
    console.log(`Trimmed label: "${label.trim()}"`);
    if (allowedLabels.has(label.trim())) {
      const key = label.trim();
      const normalized = normalize(value);
      flatValues[key] = normalized;
      console.log(`  Added allowed label: ${key} -> ${normalized}`);
    }
  }
  console.log(`Total cellPattern regex matches found: ${matchesCount}`);

  const cotacaoPattern = /class="_card cotacao"[\s\S]*?class="value"\s*>\s*R\$\s*([\d,.-]+)[\s\S]*?class="daily-variation-badge\s+daily-variation-badge--(positive|negative)"[^>]*>([\s\S]*?)<\/span>/;
  const cotacaoMatch = cotacaoPattern.exec(fetchedHtml);
  if (cotacaoMatch) {
    const priceVal = cotacaoMatch[1].trim();
    flatValues['Cotação'] = normalize(priceVal);
    console.log(`Cotacao Match: ${priceVal}`);
  } else {
    console.log("No cotacao card match found.");
  }

  const titlePattern = /<title>\s*([^-<]+)\s*-\s*([^-<]+)/i;
  const titleMatch = titlePattern.exec(fetchedHtml);
  let parsedTicker = "";
  let parsedEmpresa = "";
  if (titleMatch) {
    parsedTicker = titleMatch[1].trim();
    parsedEmpresa = titleMatch[2].trim();
    console.log(`Title Match: ticker="${parsedTicker}", empresa="${parsedEmpresa}"`);
  } else {
    console.log("No title match found.");
  }

  console.log("Result Object:", {
    ticker: parsedTicker,
    empresa: parsedEmpresa,
    flatValues
  });
}

test("petr4");
