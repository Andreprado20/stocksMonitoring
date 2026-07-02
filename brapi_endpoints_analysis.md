# BRAPI Endpoints Capability & Relevance Analysis

This analysis determines whether the JSON responses from **BRAPI** (as documented in [Documentação de Retornos da BRAPI.md](file:///c:/Users/andre/Documents/AdvancedWeb/stocksMonitoring/Documentação%20de%20Retornos%20da%20BRAPI.md)) contain the necessary data to reproduce and automate the stock dashboard from [Levantamento.xlsx](file:///c:/Users/andre/Documents/AdvancedWeb/stocksMonitoring/Levantamento.xlsx).

---

## 1. Feasibility Verdict

> [!TIP]
> **Yes, the documented BRAPI JSON structures are 100% capable** of providing all required information (both directly and indirectly) to automate the spreadsheet logic. 

By combining **Quotes**, **Statistics**, **Balance Sheet**, and **Dividends** endpoints, we can satisfy all requirements, including custom handling of financial institutions (banks) which do not list standard net debt metrics.

---

## 2. Spreadsheet-to-API Property Mapping

Below is the mapping showing where each spreadsheet column draws its raw data:

| Column | Spreadsheet Name | Derivation / Formula | BRAPI Resource Path | Attribute |
| :--- | :--- | :--- | :--- | :--- |
| **E** | **Empresa** | Raw | `/stocks/quotes` | `results[].data.longName` |
| **F** | **Ação (Ticker)** | Raw | `/stocks/quotes` | `results[].symbol` |
| **G** | **Preço Atual** | Raw | `/stocks/quotes` | `results[].data.regularMarketPrice` |
| **H** | **VPA** (Book Value/Share) | Raw | `/stocks/statistics` | `results[].data.bookValue` |
| **I** | **LPA** (Earnings/Share) | Raw | `/stocks/statistics` | `results[].data.earningsPerShare` |
| **J** | **Preço Justo** | `=SQRT(22.5 * VPA * LPA)` | *Derived in application* | - |
| **K** | **Upside** | `=(Preço Justo - Preço Atual) / Preço Atual` | *Derived in application* | - |
| **L** | **P/VP** | `=Preço Atual / VPA` | *Derived in application* | - |
| **M** | **ROE** (Return on Equity) | Raw / Derived | `/stocks/financial-data` <br> *or* `/stocks/statistics` | `results[].data.returnOnEquity` <br> *or* computed as `LPA / VPA` |
| **N** | **Payout** | Derived | `/stocks/dividends` <br> *or* `/stocks/statistics` | Sum of `cashDividends[].rate` (last 12m) / `LPA`<br> *or* `dividendYield * trailingPE` |
| **O** | **Dívida líquida/Patrimônio** | Derived / Null for Banks | `/stocks/balance-sheet` <br> `/tickers` (to identify Banks) | Computed from `loansAndFinancing`, `longTermLoansAndFinancing`, `debentures`, `cash`, `shortTermInvestments`, `shareholdersEquity` |
| **P** | **Margem Líquida** | Raw | `/stocks/statistics` | `results[].data.profitMargins` |

---

## 3. Endpoint-by-Endpoint Attribute Mapping

### 1. `/stocks/quotes`
* **Status**: **ESSENTIAL** (provides real-time pricing and profile details).
* **Attributes to KEEP**:
  * `symbol` - Used to identify the ticker.
  * `data.longName` (or `data.shortName`) - Used for **Empresa**.
  * `data.regularMarketPrice` - Used for **Preço Atual**.
  * `data.logourl` - Used to display the company logo in the UI.
* **Attributes to DISCARD**:
  * `requestedSymbol`, `changed`, `requestedAt`, `took`
  * `data.currency`, `data.regularMarketDayHigh`, `data.regularMarketDayLow`, `data.regularMarketDayRange`, `data.regularMarketChange`, `data.regularMarketChangePercent`, `data.regularMarketTime`, `data.marketCap`, `data.regularMarketVolume`, `data.regularMarketPreviousClose`, `data.regularMarketOpen`, `data.fiftyTwoWeekRange`, `data.fiftyTwoWeekLow`, `data.fiftyTwoWeekHigh`

---

### 2. `/stocks/dividends`
* **Status**: **ESSENTIAL** (used to calculate Payout).
* **Attributes to KEEP**:
  * `symbol` - Used to identify the ticker.
  * `data.cashDividends` - Array containing individual payments.
    * `rate` - The dividend rate paid per share.
    * `paymentDate` (and/or `lastDatePrior`, `approvedOn`) - Used to filter and select only dividends paid in the last 12 months.
* **Attributes to KEEP (for search/filtering)**:
  * None other than the items in `cashDividends` needed for summing rate over 12m.
* **Attributes to DISCARD**:
  * `requestedSymbol`, `changed`, `requestedAt`, `took`
  * `data.cashDividends[].assetIssued`, `data.cashDividends[].relatedTo`, `data.cashDividends[].isinCode`, `data.cashDividends[].label`, `data.cashDividends[].remarks`
  * `data.stockDividends`, `data.subscriptions`

---

### 3. `/stocks/statistics`
* **Status**: **ESSENTIAL** (provides critical valuation and profit metrics).
* **Attributes to KEEP**:
  * `symbol` - Used to identify the ticker.
  * `data.bookValue` - **VPA** (Book Value per Share).
  * `data.earningsPerShare` (or `data.trailingEps`) - **LPA** (Earnings per Share).
  * `data.profitMargins` - **Margem Líquida** (Net Profit Margin).
  * `data.dividendYield` (or `yield`) - Optional backup for payout calculation.
  * `data.trailingPE` - Optional backup for payout calculation.
* **Attributes to DISCARD**:
  * Over 40 financial metrics not needed for the sheet, including: `priceHint`, `enterpriseValue`, `forwardPE`, `floatShares`, `sharesOutstanding`, `sharesShort`, `sharesShortPriorMonth`, `sharesShortPreviousMonthDate`, `dateShortInterest`, `sharesPercentSharesOut`, `heldPercentInsiders`, `heldPercentInstitutions`, `shortRatio`, `shortPercentOfFloat`, `beta`, `impliedSharesOutstanding`, `category`, `priceToBook`, `fundFamily`, `legalType`, `lastFiscalYearEnd`, `nextFiscalYearEnd`, `mostRecentQuarter`, `earningsQuarterlyGrowth`, `netIncomeToCommon`, `forwardEps`, `pegRatio`, `lastSplitFactor`, `lastSplitDate`, `enterpriseToRevenue`, `enterpriseToEbitda`, `52WeekChange`, `SandP52WeekChange`, `lastDividendValue`, `lastDividendDate`, `ytdReturn`, `beta3Year`, `totalAssets`, `fundInceptionDate`, `threeYearAverageReturn`, `fiveYearAverageReturn`, `morningStarOverallRating`, `morningStarRiskRating`, `annualReportExpenseRatio`, `lastCapGain`, `annualHoldingsTurnover`, `marketCap`.

---

### 4. `/stocks/fiancial-data`
* **Status**: **ESSENTIAL** (provides Return on Equity (ROE) directly).
* **Attributes to KEEP**:
  * `symbol` - Used to identify the ticker.
  * `data.returnOnEquity` - **ROE** (Return on Equity).
  * `data.profitMargins` - **Margem Líquida** (optional backup/confirmation).
  * `data.debtToEquity` - Optional backup for debt structure.
  * `data.totalCash` - Optional backup cash reserves.
  * `data.totalDebt` - Optional backup total debt.
* **Attributes to DISCARD**:
  * `currentPrice`, `targetHighPrice`, `targetLowPrice`, `targetMeanPrice`, `targetMedianPrice`, `recommendationMean`, `recommendationKey`, `numberOfAnalystOpinions`, `totalCashPerShare`, `ebitda`, `quickRatio`, `currentRatio`, `totalRevenue`, `revenuePerShare`, `returnOnAssets`, `grossProfits`, `freeCashflow`, `operatingCashflow`, `earningsGrowth`, `revenueGrowth`, `earningsGrowthAnnual`, `revenueGrowthAnnual`, `grossMargins`, `ebitdaMargins`, `operatingMargins`, `financialCurrency`.

---

### 5. `/stocks/balance-sheet`
* **Status**: **ESSENTIAL** (used to calculate Net Debt / Equity for non-financial corporations).
* **Attributes to KEEP**:
  * `symbol` - Used to identify the ticker.
  * `data[]` - Array of balance sheets. We select the most recent based on `endDate` where `type === "yearly"` (or `"quarterly"`).
    * `type` - To distinguish annual sheets from quarterly reports.
    * `endDate` - To find the most recent period.
    * `cash` - Cash reserves.
    * `shortTermInvestments` - Short-term investments / equivalents.
    * `shareholdersEquity` - Shareholders' Equity (Patrimônio Líquido).
    * `loansAndFinancing` - Short-term debt.
    * `longTermLoansAndFinancing` - Long-term debt.
    * `debentures` (if present) - Debentures.
    * `longTermDebentures` (if present) - Long-term debentures.
* **Attributes to DISCARD**:
  * Over 90 detailed balance sheet fields including: `netReceivables`, `inventory`, `otherCurrentAssets`, `totalCurrentAssets`, `longTermInvestments`, `propertyPlantEquipment`, `otherAssets`, `totalAssets`, `accountsPayable`, `shortLongTermDebt`, `otherCurrentLiab`, `longTermDebt`, `otherLiab`, `totalCurrentLiabilities`, `totalLiab`, `commonStock`, `retainedEarnings`, `treasuryStock`, `otherStockholderEquity`, `netTangibleAssets`, `goodWill`, `intangibleAssets`, `deferredLongTermAssetCharges`, `deferredLongTermLiab`, `minorityInterest`, `capitalSurplus`, `financialAssets`, `centralBankCompulsoryDeposit`, `financialAssetsMeasuredAtFairValueThroughProfitOrLoss`, `currentAndDeferredTaxes`, `investments`, `financialAssetsFVThroughOCI`, `financialAssetsAtAmortizedCost`, `accountsReceivableFromClients`, `biologicalAssets`, `taxesToRecover`, `prepaidExpenses`, `longTermAssets`, `longTermRealizableAssets`, `longTermReceivables`, `creditsWithRelatedParties`, `shareholdings`, `investmentProperties`, `nonCurrentAssets`, `provisions`, `taxLiabilities`, `socialAndLaborObligations`, `providers`, `taxObligations`, `leaseFinancing`, `longTermLeaseFinancing`, `otherObligations`, `profitsAndRevenuesToBeAppropriated`, and other custom accounts.

---

## 6. `/stocks/cash-flow`
* **Status**: **OPTIONAL / HIGHLY RECOMMENDED (for Data Robustness & Future Expansion)**
* **Why it can be useful (Indirectly & Future-Proofing)**:
  * **Fallback for Cash Balance**: In API integrations like BRAPI, detailed balance sheet responses (like `/stocks/balance-sheet`) can sometimes return incomplete data or nulls for `cash` and `shortTermInvestments`. The `/stocks/cash-flow` endpoint provides `finalCashBalance` (the ending Cash & Cash Equivalents), which serves as a highly reliable fallback for the "Cash" portion of the **Dívida Líquida / Patrimônio** formula.
  * **FCF-Based Analysis**: Free Cash Flow (`freeCashFlow`) and Operating Cash Flow (`operatingCashFlow`) are the gold standards for assessing the health and sustainability of a company's **Payout** policy and debt coverage. If the dashboard is expanded to show dividend safety metrics (like FCF Payout Ratio or FCF Yield), this endpoint is essential.
* **Attributes to KEEP**:
  * `symbol` - Used to identify the ticker.
  * `data[]` - Array of cash flow reports (filter by `type === "yearly"` and latest `endDate`).
    * `type` - To distinguish yearly cash flows.
    * `endDate` - To find the most recent period.
    * `finalCashBalance` - Serves as a fallback cash balance for Net Debt calculations.
    * `operatingCashFlow` - Useful for validating operating cash generation.
    * `freeCashFlow` - Useful for checking dividend coverage and future FCF Yield expansion.
* **Attributes to DISCARD**:
  * `incomeFromOperations`, `netIncomeBeforeTaxes`, `adjustmentsToProfitOrLoss`, `changesInAssetsAndLiabilities`, `otherOperatingActivities`, `cashGeneratedInOperations`, `investmentCashFlow`, `financingCashFlow`, `exchangeVariationWithoutCash`, `foreignExchangeRateWithoutCash`, `increaseOrDecreaseInCash`, `initialCashBalance`.


---

## 7. `/stocks/profile`
* **Status**: **NOT UNIQUE / REDUNDANT** (all required attributes like Company Name and Ticker are already available in the simpler `/stocks/quotes` endpoint. The `sector` attribute, if needed to identify financial institutions, can be retrieved directly from `/tickers`).
* **Notification**: We recommend **NOT** creating types and service files for this endpoint, as it does not contain any unique attributes required for the spreadsheet reproduction.

---

## 8. `/tickers`
* **Status**: **ESSENTIAL** (used for asset autocomplete search and identifying company sectors).
* **Attributes to KEEP**:
  * `symbol` - Ticker of the stock (e.g. `BBDC4`).
  * `name` (or `longName`) - Display name in search results (e.g. `Banco Bradesco SA`).
  * `logoUrl` - Ticker logo for visual aesthetics.
  * `sector` - Used to identify if the sector is `"Finance"` (which indicates a financial institution, allowing us to override the **Net Debt / Equity** ratio as `-` in the dashboard).
* **Attributes to DISCARD**:
  * `assetType`, `subType`, `exchange`, `isActive`
  * `quote` (entire sub-object: `lastPrice`, `changePercent`, `volume`, `marketCap`). We fetch current prices and market caps directly from `/stocks/quotes` or `/stocks/statistics` for precision.

---

## 4. Derived & Indirect Formulas in the Dashboard

For completeness, here is how the application must handle the derived columns and financial calculations:

1. **Preço Justo (Graham Value)**:
   $$\text{Preço Justo} = \sqrt{22.5 \times \text{VPA} \times \text{LPA}}$$
   *If either VPA or LPA is negative or null, Preço Justo should display as `-` or `N/A`.*

2. **Upside**:
   $$\text{Upside} = \frac{\text{Preço Justo} - \text{Preço Atual}}{\text{Preço Atual}}$$
   *If Preço Justo is not a number, Upside should display as `-` or `N/A`.*

3. **P/VP**:
   $$\text{P/VP} = \frac{\text{Preço Atual}}{\text{VPA}}$$

4. **ROE (Return on Equity)**:
   * Option A: Use the direct property `results[].data.returnOnEquity` from `/stocks/financial-data`.
   * Option B (Spreadsheet Formula): Calculate as `LPA / VPA` using values from `/stocks/statistics`.

5. **Payout**:
   * Option A (Detailed): Fetch `/stocks/dividends`, sum the cash dividend `rate`s paid in the trailing 12 months, and divide by the `LPA` from `/stocks/statistics`.
   * Option B (Approximation): Multiply `dividendYield` by `trailingPE` (both from `/stocks/statistics` data).

6. **Dívida Líquida / Patrimônio (Net Debt / Equity)**:
   * **For Financial Institutions** (`sector === "Finance"` or `"Banking"` or `"Insurance"`): Display as `-` (standard practice in Excel sheets since banks are highly leveraged by design and standard Net Debt is a meaningless metric for them).
   * **For Normal Corporations**:
     $$\text{Net Debt} = (\text{loansAndFinancing} + \text{longTermLoansAndFinancing} + \text{debentures} + \text{longTermDebentures}) - (\text{cash} + \text{shortTermInvestments})$$
     $$\text{Net Debt / Equity} = \frac{\text{Net Debt}}{\text{shareholdersEquity}}$$
     *(All inputs fetched from `/stocks/balance-sheet`)*
