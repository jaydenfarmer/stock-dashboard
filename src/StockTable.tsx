import React, { useEffect, useState } from "react";
import axios from "axios";

type StockData = {
  symbol: string;
  price: string;
  change: string;
  changePercent: string;
};

const symbols = ["AAPL", "GOOGL", "MSFT"];

const StockTable: React.FC = () => {
  const [stocks, setStocks] = useState<StockData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const results: StockData[] = [];
        for (const symbol of symbols) {
            const res = await axios.get<{ [key: string]: any }>(
              `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${import.meta.env.VITE_ALPHA_API_KEY}`
            );
            const quote = res.data["Global Quote"];
          results.push({
            symbol,
            price: quote["05. price"],
            change: quote["09. change"],
            changePercent: quote["10. change percent"],
          });
        }
        setStocks(results);
      } catch (err) {
        setError("Failed to fetch stock data");
      } finally {
        setLoading(false);
      }
    };

    fetchStocks();
  }, []);

  if (loading) return <p className="text-center mt-4">Loading...</p>;
  if (error) return <p className="text-center mt-4 text-red-500">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <table className="w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Symbol</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Change</th>
            <th className="p-2 border">Change %</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((s) => (
            <tr key={s.symbol} className="text-center">
              <td className="p-2 border">{s.symbol}</td>
              <td className="p-2 border">${parseFloat(s.price).toFixed(2)}</td>
              <td className={`p-2 border ${parseFloat(s.change) >= 0 ? "text-green-600" : "text-red-600"}`}>
                {s.change}
              </td>
              <td className="p-2 border">{s.changePercent}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StockTable;
