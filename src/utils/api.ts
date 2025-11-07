import type { Coins, Info, Ohlcv, Price } from "../types/data";

export const fetchCoinInfo = (coinId: string): Promise<Info> => {
  return fetch(`https://api.coinpaprika.com/v1/coins/${coinId}`).then((res) =>
    res.json()
  );
};
export const fetchCoinPrice = (coinId: string): Promise<Price> => {
  return fetch(`https://api.coinpaprika.com/v1/tickers/${coinId}`).then((res) =>
    res.json()
  );
};
export const fetchCoins = (): Promise<Coins[]> => {
  return fetch(`https://api.coinpaprika.com/v1/coins`)
    .then((res) => res.json())
    .then((data) => data.slice(0, 10));
};
export const fetchOhlcv = (coinId: string): Promise<Ohlcv[]> => {
  return fetch(
    `https://ohlcv-api.nomadcoders.workers.dev?coinId=${coinId}`
  ).then((res) => res.json());
};
