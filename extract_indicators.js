function normalize(valStr) {
    valStr = valStr.trim();
    if (valStr.endsWith('%')) {
        return valStr.replace(',', '.').replace(/\s+/g, '');
    } else {
        const parsed = parseFloat(valStr.replace(',', '.').replace(/\s+/g, ''));
        return isNaN(parsed) ? valStr : parsed;
    }
}


async function extractIndicators(tickerSymbol) {
    let htmlContent;
    try {
        // htmlContent = fs.readFileSync(filePath, 'utf8');
        let response = await fetch(`https://investidor10.com.br/acoes/${tickerSymbol}/`);
        htmlContent = await response.text();
        // console.log(htmlContent);
    } catch (e) {
        console.error(`Error reading file: ${e.message}`);
        process.exit(1);
    }

    // Regex to match cell elements and extract labels and values
    const cellPattern = /<div class="cell"\s*[^>]*>[\s\S]*?<span class="d-flex justify-content-between[^>]*>\s*([\s\S]*?)\s*<i[\s\S]*?<div class="value[^>]*>\s*<span>\s*([\s\S]*?)\s*<\/span>/g;

    const flatValues = {};
    let match;
    while ((match = cellPattern.exec(htmlContent)) !== null) {
        const label = match[1].trim();
        const valStr = match[2].trim();
        flatValues[label] = normalize(valStr);
    }

    // Extract Cotação Card
    const cotacaoPattern = /class="_card cotacao"[\s\S]*?class="value"\s*>\s*R\$\s*([\d,.-]+)[\s\S]*?class="daily-variation-badge\s+daily-variation-badge--(positive|negative)"[^>]*>([\s\S]*?)<\/span>/;
    const cotacaoMatch = cotacaoPattern.exec(htmlContent);
    if (cotacaoMatch) {
        const priceVal = cotacaoMatch[1].trim();
        // const sign = cotacaoMatch[2] === 'negative' ? '-' : '+';
        // const dailyVarRaw = cotacaoMatch[3].replace(/<svg[\s\S]*?<\/svg>/g, '').trim();
        
        flatValues['Cotação'] = normalize(priceVal);
        // flatValues['Cotação (Variação Diária)'] = normalize(sign + dailyVarRaw);
    }

    // Extract other cards (pl, val, vp, dy)
    const otherCardsPattern = /class="_card (pl|val|vp|dy)"[\s\S]*?span title="([^"]+)"[\s\S]*?class="_card-body"\s*>\s*(?:<div\s*>)?\s*<span>\s*([\s\S]*?)\s*<\/span>/g;
    let cardMatch;
    while ((cardMatch = otherCardsPattern.exec(htmlContent)) !== null) {
        const label = cardMatch[2].trim();
        const valStr = cardMatch[3].trim();
        flatValues[label] = normalize(valStr);
    }

    // Extract Ticker and Company Name from Title
    let ticker = null;
    let empresa = null;
    const titlePattern = /<title>\s*([^-<]+)\s*-\s*([^-<]+)/i;
    const titleMatch = titlePattern.exec(htmlContent);
    if (titleMatch) {
        ticker = titleMatch[1].trim();
        empresa = titleMatch[2].trim();
    }

    return {
        ticker,
        empresa,
        flatValues
    };
}

// if (process.argv.length < 3) {
//     console.log("Usage: node extract_indicators.js <path_to_html_file>");
//     process.exit(1);
// }

const result = await extractIndicators("jhsf3");

console.log(JSON.stringify(result, null, 2));
