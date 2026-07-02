"use client";

import React, { useState, useEffect, useRef } from "react";
import { INITIAL_STOCKS, STOCK_FALLBACKS, POPULAR_B3_TICKERS, Stock } from "./initialStocks";
import { api } from "../api";

export default function Dashboard() {
  // State variables
  const [tickers, setTickers] = useState<string[]>([]);
  const [stocksData, setStocksData] = useState<Record<string, Stock>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [apiStatus, setApiStatus] = useState<"online" | "loading" | "offline">("online");
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  
  // Search dropdown states
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load initial data from localStorage or initial stocks list
  useEffect(() => {
    // Get Monitored Tickers
    const savedTickers = localStorage.getItem("monitored_tickers");
    if (savedTickers) {
      try {
        const loadedTickers = JSON.parse(savedTickers);
        setTickers(loadedTickers);
        fetchStockData(loadedTickers);
      } catch {
        const defaultTickers = INITIAL_STOCKS.map(s => s.ticker);
        setTickers(defaultTickers);
        fetchStockData(defaultTickers);
      }
    } else {
      const defaultTickers = INITIAL_STOCKS.map(s => s.ticker);
      setTickers(defaultTickers);
      localStorage.setItem("monitored_tickers", JSON.stringify(defaultTickers));
      fetchStockData(defaultTickers);
    }
  }, []);

  // Handle click outside dropdown to close it
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Core function to fetch data from the HTML retrieving client
  const fetchStockData = async (tickersList: string[]) => {
    if (tickersList.length === 0) return;
    setLoading(true);
    setApiStatus("loading");
    
    try {
      // Fetch HTML parsing results in chunks of 5 to avoid overloading the backend
      const chunkSize = 5;
      for (let i = 0; i < tickersList.length; i += chunkSize) {
        const chunk = tickersList.slice(i, i + chunkSize);
        
        const results = await Promise.all(
          chunk.map(async (ticker) => {
            try {
              return await api.mountResponseObject(ticker);
            } catch (err) {
              console.error(`Error fetching data for ${ticker}:`, err);
              return null;
            }
          })
        );

        const chunkUpdates: Record<string, Stock> = {};

        results.forEach((res, index) => {
          const ticker = chunk[index].toUpperCase();
          if (res && res.ticker) {
            const parsePercentage = (val: string | number | null | undefined): number | null => {
              if (val === null || val === undefined) return null;
              if (typeof val === "number") return val;
              const cleaned = val.replace("%", "").trim();
              const parsed = parseFloat(cleaned);
              if (isNaN(parsed)) return null;
              return parsed / 100;
            };

            const parseNumber = (val: any): number | null => {
              if (val === null || val === undefined) return null;
              if (typeof val === "number") return val;
              const parsed = parseFloat(val);
              return isNaN(parsed) ? null : parsed;
            };

            const flat = res.flatValues;
            
            chunkUpdates[ticker] = {
              ticker: res.ticker.toUpperCase(),
              empresa: res.empresa || ticker,
              preco_atual: parseNumber(flat["Cotação"]),
              vpa: parseNumber(flat["VPA"]),
              lpa: parseNumber(flat["LPA"]),
              roe: parsePercentage(flat["ROE"]),
              payout: parsePercentage(flat["Payout"]),
              divida_liquida_patrimonio: parseNumber(flat["Dívida Líquida / Patrimônio"]),
              margem_liquida: parsePercentage(flat["Margem Líquida"]),
              isLive: true
            };
          } else {
            const fallback = STOCK_FALLBACKS[ticker];
            chunkUpdates[ticker] = fallback ? { ...fallback, isLive: false } : {
              ticker: ticker,
              empresa: ticker,
              preco_atual: null,
              vpa: null,
              lpa: null,
              roe: null,
              payout: null,
              divida_liquida_patrimonio: null,
              margem_liquida: null,
              isLive: false
            };
          }
        });

        setStocksData(prev => ({ ...prev, ...chunkUpdates }));
      }

      setApiStatus("online");
    } catch (error) {
      console.error("Error fetching stocks:", error);
      setApiStatus("offline");
      setAlertMessage("Não foi possível carregar os dados dos ativos.");
      
      const fallbackUpdates: Record<string, Stock> = {};
      tickersList.forEach(t => {
        const ticker = t.toUpperCase();
        const fallback = STOCK_FALLBACKS[ticker];
        fallbackUpdates[ticker] = fallback ? { ...fallback, isLive: false } : {
          ticker: ticker,
          empresa: ticker,
          preco_atual: null,
          vpa: null,
          lpa: null,
          roe: null,
          payout: null,
          divida_liquida_patrimonio: null,
          margem_liquida: null,
          isLive: false
        };
      });
      setStocksData(prev => ({ ...prev, ...fallbackUpdates }));
    } finally {
      setLoading(false);
    }
  };

  // Add stock in a single click
  const handleAddStock = async (tickerToAdd: string) => {
    const uppercaseTicker = tickerToAdd.trim().toUpperCase();
    if (!uppercaseTicker) return;

    if (tickers.includes(uppercaseTicker)) {
      setAlertMessage(`Ação ${uppercaseTicker} já está sendo monitorada.`);
      setIsDropdownOpen(false);
      return;
    }

    const newTickers = [...tickers, uppercaseTicker];
    setTickers(newTickers);
    localStorage.setItem("monitored_tickers", JSON.stringify(newTickers));
    setIsDropdownOpen(false);
    setSearchQuery("");

    // Dynamically fetch and append details for ONLY the new ticker!
    setLoading(true);
    setApiStatus("loading");

    try {
      const res = await api.mountResponseObject(uppercaseTicker);
      
      const parsePercentage = (val: string | number | null | undefined): number | null => {
        if (val === null || val === undefined) return null;
        if (typeof val === "number") return val;
        const cleaned = val.replace("%", "").trim();
        const parsed = parseFloat(cleaned);
        if (isNaN(parsed)) return null;
        return parsed / 100;
      };

      const parseNumber = (val: any): number | null => {
        if (val === null || val === undefined) return null;
        if (typeof val === "number") return val;
        const parsed = parseFloat(val);
        return isNaN(parsed) ? null : parsed;
      };

      if (res && res.ticker) {
        const flat = res.flatValues;
        setStocksData(prev => ({
          ...prev,
          [uppercaseTicker]: {
            ticker: res.ticker.toUpperCase(),
            empresa: res.empresa || uppercaseTicker,
            preco_atual: parseNumber(flat["Cotação"]),
            vpa: parseNumber(flat["VPA"]),
            lpa: parseNumber(flat["LPA"]),
            roe: parsePercentage(flat["ROE"]),
            payout: parsePercentage(flat["Payout"]),
            divida_liquida_patrimonio: parseNumber(flat["Dívida Líquida / Patrimônio"]),
            margem_liquida: parsePercentage(flat["Margem Líquida"]),
            isLive: true
          }
        }));
      } else {
        const fallback = STOCK_FALLBACKS[uppercaseTicker];
        setStocksData(prev => ({
          ...prev,
          [uppercaseTicker]: fallback ? { ...fallback, isLive: false } : {
            ticker: uppercaseTicker,
            empresa: uppercaseTicker,
            preco_atual: null,
            vpa: null,
            lpa: null,
            roe: null,
            payout: null,
            divida_liquida_patrimonio: null,
            margem_liquida: null,
            isLive: false
          }
        }));
      }
      setApiStatus("online");
    } catch (err) {
      console.error(`Error adding ticker ${uppercaseTicker}:`, err);
      const fallback = STOCK_FALLBACKS[uppercaseTicker];
      setStocksData(prev => ({
        ...prev,
        [uppercaseTicker]: fallback ? { ...fallback, isLive: false } : {
          ticker: uppercaseTicker,
          empresa: uppercaseTicker,
          preco_atual: null,
          vpa: null,
          lpa: null,
          roe: null,
          payout: null,
          divida_liquida_patrimonio: null,
          margem_liquida: null,
          isLive: false
        }
      }));
      setApiStatus("online");
    } finally {
      setLoading(false);
    }
  };

  // Remove stock
  const handleRemoveStock = (tickerToRemove: string) => {
    const newTickers = tickers.filter(t => t !== tickerToRemove);
    setTickers(newTickers);
    localStorage.setItem("monitored_tickers", JSON.stringify(newTickers));
    
    const newData = { ...stocksData };
    delete newData[tickerToRemove];
    setStocksData(newData);
  };

  // Format helper functions
  const formatCurrency = (val: number | null | undefined) => {
    if (val === null || val === undefined || isNaN(val)) return "-";
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(val);
  };

  const formatPercent = (val: number | null | undefined) => {
    if (val === null || val === undefined || isNaN(val)) return "-";
    return new Intl.NumberFormat("pt-BR", { 
      style: "percent", 
      minimumFractionDigits: 1, 
      maximumFractionDigits: 2 
    }).format(val);
  };

  const formatRatio = (val: number | null | undefined) => {
    if (val === null || val === undefined || isNaN(val)) return "-";
    return new Intl.NumberFormat("pt-BR", { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    }).format(val);
  };

  // Calculations for Table Rows
  interface ProcessedStock extends Stock {
    preco_justo: number | null;
    upside: number | null;
    p_vp: number | null;
  }

  const getCalculatedRow = (stock: Stock | undefined): ProcessedStock => {
    if (!stock) {
      return {
        empresa: "-",
        ticker: "",
        preco_atual: null,
        vpa: null,
        lpa: null,
        payout: null,
        divida_liquida_patrimonio: null,
        margem_liquida: null,
        preco_justo: null,
        upside: null,
        p_vp: null
      };
    }

    const preco_atual = stock.preco_atual;
    const vpa = stock.vpa;
    const lpa = stock.lpa;

    // Graham Fair Price: Sqrt(22.5 * VPA * LPA)
    let preco_justo = null;
    let upside = null;

    if (vpa !== null && lpa !== null && vpa > 0 && lpa > 0) {
      preco_justo = Math.sqrt(22.5 * vpa * lpa);
      if (preco_atual !== null && preco_atual > 0) {
        upside = (preco_justo - preco_atual) / preco_atual;
      }
    }

    // P/VP: Preco / VPA
    const p_vp = (preco_atual !== null && vpa !== null && vpa !== 0) ? (preco_atual / vpa) : null;

    return {
      ...stock,
      preco_justo,
      upside,
      p_vp
    };
  };

  // Calculate Global Stats
  const processedRows = tickers
    .map(t => getCalculatedRow(stocksData[t]))
    .filter(r => r.ticker !== "");
  
  const totalMonitored = processedRows.length;
  const positiveUpsideCount = processedRows.filter(r => r.upside !== null && r.upside > 0).length;
  
  const averageUpside = processedRows.length > 0
    ? processedRows.reduce((sum, r) => sum + (r.upside !== null && r.upside > -1 ? r.upside : 0), 0) / processedRows.length
    : 0;

  const topPick = processedRows.reduce<ProcessedStock | null>((best, current) => {
    if (current.upside === null) return best;
    if (!best || (best.upside !== null && current.upside > best.upside)) return current;
    return best;
  }, null);

  // Filter tickers for autocomplete search
  const filteredSearchTickers = POPULAR_B3_TICKERS.filter(item => {
    const q = searchQuery.toLowerCase();
    return item.ticker.toLowerCase().includes(q) || item.name.toLowerCase().includes(q);
  });

  return (
    <div className="w-full max-w-[1440px] mx-auto p-4 sm:p-8 flex flex-col gap-6 sm:gap-8 font-sans">
      {/* Upper Navigation & Logo Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 sm:px-8 bg-[#161e31]/70 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl transition-colors duration-300 hover:border-white/15">
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-br from-brand-green to-brand-blue w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-[#0a0e17] text-xl shadow-[0_0_15px_rgba(0,230,118,0.3)] select-none">
            B3
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent tracking-tight">
              Monitoramento de Ativos B3
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">
              Réplica da Planilha Graham
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-900/50 border border-white/5 rounded-xl px-3 py-1.5 text-xs text-slate-300">
            <span className={`w-2 h-2 rounded-full inline-block ${
              apiStatus === "loading" 
                ? "bg-brand-amber animate-pulse" 
                : apiStatus === "offline" 
                ? "bg-brand-red" 
                : "bg-brand-green animate-pulse"
            }`}></span>
            <span className="font-medium">
              {apiStatus === "loading" 
                ? "Atualizando dados..." 
                : apiStatus === "offline" 
                ? "Erro de Conexão com API" 
                : "API Brapi: Conectada"}
            </span>
          </div>

          <button 
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white rounded-xl text-xs font-semibold border border-white/10 hover:border-white/20 active:scale-95 transition-all cursor-pointer"
            onClick={() => fetchStockData(tickers)} 
            disabled={loading}
          >
            <svg className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1 1 21.306 7M21 12h-5" />
            </svg>
            Atualizar
          </button>
        </div>
      </header>

      {/* Alert Banner */}
      {alertMessage && (
        <div className="flex justify-between items-center px-6 py-4 bg-brand-blue/10 border border-brand-blue/20 text-slate-200 text-sm font-medium rounded-xl shadow-lg">
          <span>{alertMessage}</span>
          <button 
            className="text-slate-400 hover:text-white transition duration-150 text-base"
            onClick={() => setAlertMessage(null)}
          >
            ✕
          </button>
        </div>
      )}

      {/* Summary Portfolio Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="p-6 bg-[#161e31]/70 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl flex flex-col gap-1 transition duration-300 hover:border-white/15">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Ativos Monitorados</span>
          <span className="text-2xl sm:text-3xl font-bold text-white mt-1">{totalMonitored}</span>
          <span className="text-xs text-slate-400 mt-1">Ações da B3 na lista</span>
        </div>
        <div className="p-6 bg-[#161e31]/70 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl flex flex-col gap-1 transition duration-300 hover:border-white/15">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Com Margem de Segurança</span>
          <span className="text-2xl sm:text-3xl font-bold text-brand-green mt-1">
            {positiveUpsideCount} <span className="text-sm font-normal text-slate-400 ml-1">({totalMonitored > 0 ? Math.round((positiveUpsideCount/totalMonitored)*100) : 0}%)</span>
          </span>
          <span className="text-xs text-slate-400 mt-1">Upside de Graham Positivo</span>
        </div>
        <div className="p-6 bg-[#161e31]/70 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl flex flex-col gap-1 transition duration-300 hover:border-white/15">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Upside Médio Geral</span>
          <span className={`text-2xl sm:text-3xl font-bold mt-1 ${averageUpside >= 0 ? "text-brand-green" : "text-brand-red"}`}>
            {averageUpside >= 0 ? "+" : ""}{formatPercent(averageUpside)}
          </span>
          <span className="text-xs text-slate-400 mt-1">Potencial médio de crescimento</span>
        </div>
        <div className="p-6 bg-[#161e31]/70 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl flex flex-col gap-1 transition duration-300 hover:border-white/15">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Melhor Oportunidade (Graham)</span>
          <span className="text-2xl sm:text-3xl font-bold text-brand-blue mt-1">
            {topPick ? topPick.ticker : "-"}
          </span>
          <span className="text-xs text-slate-400 mt-1">
            {topPick && topPick.upside !== null ? `Upside: +${Math.round(topPick.upside * 100)}%` : "Nenhum ativo qualificado"}
          </span>
        </div>
      </section>

      {/* Control bar for searching & filtering */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-6 bg-[#161e31]/70 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl hover:border-white/15 transition duration-300 relative z-20">
        <h2 className="text-lg font-bold text-white">Ações em Monitoramento</h2>
        
        {/* Dropdown with search box */}
        <div className="relative w-full sm:w-80" ref={dropdownRef}>
          <button 
            className="w-full px-4 py-2.5 bg-slate-900/50 hover:bg-slate-900 border border-white/10 rounded-xl text-left text-slate-200 hover:border-white/20 transition duration-200 flex items-center justify-between cursor-pointer text-sm font-semibold"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <span>Adicionar nova ação...</span>
            <svg className="w-4 h-4 text-slate-400 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 left-0 mt-2 p-2 bg-slate-950/95 border border-white/10 rounded-xl shadow-2xl z-50 flex flex-col gap-1 max-h-72 overflow-hidden backdrop-blur-md">
              <input 
                type="text" 
                className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-lg text-slate-200 text-sm focus:outline-none focus:border-brand-green/40 transition font-medium" 
                placeholder="Buscar por ticker ou nome..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <div className="overflow-y-auto mt-1 flex flex-col gap-0.5">
                {filteredSearchTickers.length > 0 ? (
                  filteredSearchTickers.map((item) => (
                    <div 
                      key={item.ticker} 
                      className="flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer hover:bg-white/[0.05] transition text-xs font-semibold" 
                      onClick={() => handleAddStock(item.ticker)}
                    >
                      <span className="font-mono text-brand-green">{item.ticker}</span>
                      <span className="text-slate-400 text-[11px] truncate max-w-[170px] font-normal">{item.name}</span>
                    </div>
                  ))
                ) : (
                  <>
                    {searchQuery.length > 2 && (
                      <div 
                        className="flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer hover:bg-white/[0.05] transition text-xs font-semibold border-t border-dashed border-white/10 mt-1" 
                        onClick={() => handleAddStock(searchQuery)}
                      >
                        <span className="text-brand-blue">Adicionar "{searchQuery.toUpperCase()}"</span>
                        <span className="text-slate-500 text-[10px] font-normal">Ticker personalizado</span>
                      </div>
                    )}
                    {searchQuery.length <= 2 && (
                      <div className="px-3 py-4 text-center text-xs text-slate-500">Nenhum ativo encontrado</div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Replica Table */}
      <section className="bg-[#161e31]/70 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl overflow-hidden hover:border-white/15 transition duration-300 relative">
        {loading && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-blue via-brand-green to-brand-blue bg-[length:200%_100%] animate-shimmer z-10"></div>
        )}
        <div className="overflow-x-auto w-full">
          <table className="w-full border-collapse text-left text-xs sm:text-sm font-medium">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider">Empresa</th>
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider">Ação</th>
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-right">Preço Atual</th>
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-right">VPA</th>
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-right">LPA</th>
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-right">Preço Justo</th>
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-right">Upside</th>
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-right">P/VP</th>
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-right">ROE</th>
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-right">Payout</th>
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-right">Dívida L./Patr.</th>
                <th className="py-4 px-4 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-right">Margem Líq.</th>
                <th className="py-4 px-4 w-12"></th>
              </tr>
            </thead>
            <tbody>
              {loading && processedRows.length === 0 ? (
                Array.from({ length: 5 }).map((_, idx) => (
                  <tr key={`skeleton-${idx}`} className="border-b border-white/5 animate-pulse">
                    <td className="py-4 px-4 max-w-[140px]">
                      <div className="h-4 bg-slate-800 rounded w-24"></div>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="h-6 bg-slate-900 rounded w-16 border border-white/5"></div>
                    </td>
                    <td className="py-4 px-4 text-right font-mono">
                      <div className="h-4 bg-slate-800 rounded w-16 ml-auto"></div>
                    </td>
                    <td className="py-4 px-4 text-right font-mono">
                      <div className="h-4 bg-slate-800 rounded w-12 ml-auto"></div>
                    </td>
                    <td className="py-4 px-4 text-right font-mono">
                      <div className="h-4 bg-slate-800 rounded w-12 ml-auto"></div>
                    </td>
                    <td className="py-4 px-4 text-right font-mono">
                      <div className="h-4 bg-slate-800 rounded w-16 ml-auto"></div>
                    </td>
                    <td className="py-4 px-4 text-right font-semibold">
                      <div className="h-4 bg-slate-800 rounded w-14 ml-auto"></div>
                    </td>
                    <td className="py-4 px-4 text-right font-mono">
                      <div className="h-4 bg-slate-800 rounded w-12 ml-auto"></div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="h-6 bg-slate-800 rounded w-16 ml-auto"></div>
                    </td>
                    <td className="py-4 px-4 text-right font-mono">
                      <div className="h-4 bg-slate-800 rounded w-12 ml-auto"></div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="h-6 bg-slate-800 rounded w-14 ml-auto"></div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="h-6 bg-slate-800 rounded w-14 ml-auto"></div>
                    </td>
                    <td className="py-4 px-4"></td>
                  </tr>
                ))
              ) : (
                <>
                  {processedRows.map((row) => (
                    <tr key={row.ticker} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors duration-150">
                      <td className="py-4 px-4 max-w-[140px] truncate text-slate-200 font-semibold" title={row.empresa}>
                        {row.empresa}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span className="font-mono font-bold text-white bg-slate-900/80 px-2 py-1 rounded border border-white/5">{row.ticker}</span>
                      </td>
                      <td className="py-4 px-4 text-right font-mono text-slate-200">{formatCurrency(row.preco_atual)}</td>
                      <td className="py-4 px-4 text-right font-mono text-slate-300">{formatCurrency(row.vpa)}</td>
                      <td className="py-4 px-4 text-right font-mono text-slate-300">{formatCurrency(row.lpa)}</td>
                      
                      {/* Calculated Price & Upside columns */}
                      <td className="py-4 px-4 text-right font-mono text-white font-bold">
                        {formatCurrency(row.preco_justo)}
                      </td>
                      <td className="py-4 px-4 text-right font-semibold">
                        {row.upside !== null ? (
                          <span className={row.upside >= 0 ? "text-brand-green" : "text-brand-red"}>
                            {row.upside >= 0 ? "▲ " : "▼ "}
                            {row.upside >= 0 ? "+" : ""}
                            {formatPercent(row.upside)}
                          </span>
                        ) : (
                          <span className="text-slate-500">-</span>
                        )}
                      </td>
                      
                      {/* Financial Ratios */}
                      <td className="py-4 px-4 text-right font-mono text-slate-300">{formatRatio(row.p_vp)}</td>
                      <td className="py-4 px-4 text-right">
                        {row.roe !== null && row.roe !== undefined ? (
                          <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border ${
                            row.roe > 0.15 
                              ? "bg-brand-green/10 text-brand-green border-brand-green/20" 
                              : row.roe > 0.08 
                              ? "bg-brand-blue/10 text-brand-blue border-brand-blue/20" 
                              : "bg-slate-800 text-slate-400 border-white/5"
                          }`}>
                            {formatPercent(row.roe)}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="py-4 px-4 text-right font-mono text-slate-300">{formatPercent(row.payout)}</td>
                      <td className="py-4 px-4 text-right">
                        {row.divida_liquida_patrimonio !== null ? (
                          <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border ${
                            row.divida_liquida_patrimonio < 0.5 
                              ? "bg-brand-green/10 text-brand-green border-brand-green/20" 
                              : row.divida_liquida_patrimonio < 1.5 
                              ? "bg-brand-amber/10 text-brand-amber border-brand-amber/20" 
                              : "bg-brand-red/10 text-brand-red border-brand-red/20"
                          }`}>
                            {formatRatio(row.divida_liquida_patrimonio)}
                          </span>
                        ) : (
                          <span className="text-slate-500">-</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-right">
                        {row.margem_liquida !== null ? (
                          <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border ${
                            row.margem_liquida > 0.15 
                              ? "bg-brand-green/10 text-brand-green border-brand-green/20" 
                              : row.margem_liquida > 0.08 
                              ? "bg-brand-blue/10 text-brand-blue border-brand-blue/20" 
                              : "bg-slate-800 text-slate-400 border-white/5"
                          }`}>
                            {formatPercent(row.margem_liquida)}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>
                      
                      {/* Delete button */}
                      <td className="py-4 px-4 text-center">
                        <button 
                          className="p-1 text-slate-400 hover:text-brand-red rounded-lg hover:bg-white/[0.05] active:scale-95 transition-all cursor-pointer"
                          onClick={() => handleRemoveStock(row.ticker)}
                          title="Remover ativo"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                  
                  {/* If monitored list is empty */}
                  {processedRows.length === 0 && (
                    <tr>
                      <td colSpan={13} className="py-16 px-4 text-center text-slate-400 text-sm font-semibold">
                        Nenhum ativo sendo monitorado. Use o campo acima para adicionar um novo ativo.
                      </td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-8 py-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-xs text-slate-500 font-semibold">
        <p>Desenvolvido com Next.js, TypeScript e Tailwind CSS v4. Fórmulas baseadas em análise financeira.</p>
        {/* <p className="flex items-center gap-1">
          <span>API fornecida por</span>
          <a href="https://brapi.dev" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">brapi.dev</a>
        </p> */}
      </footer>
    </div>
  );
}
