import { useEffect, useState } from "react";

import { Info, Price } from "../types/data";

const useFetchCoin = (coinId: string) => {
  const [isLoading, setIsLoading] = useState(true);
  const [info, setInfo] = useState<Info>();
  const [price, setPrice] = useState<Price>();

  useEffect(() => {
    (async () => {
      const info = await (
        await fetch(`http://localhost:3001/coin/${coinId}`)
      ).json();
      const price = await (
        await fetch(`http://localhost:3001/ticker/${coinId}`)
      ).json();
      setInfo(info);
      setPrice(price);
      setIsLoading(false);
    })();
  }, [coinId]);

  return {
    info,
    price,
    isLoading,
  };
};

export default useFetchCoin;
