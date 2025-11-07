import { Link } from "react-router-dom";
import styled from "styled-components";

import Header from "../../components/Header";
import { useQuery } from "@tanstack/react-query";
import { fetchCoins } from "../../utils/api";

const Container = styled.div`
  padding: 0 20px;
  max-width: 480px;
  margin: auto;
`;
const CoinList = styled.ul`
  li {
    background-color: #bcb8b1;
    border-radius: 10px;
    margin-bottom: 10px;
    a {
      display: flex;
      gap: 10px;
      align-items: center;
      padding: 20px;
      transition: color 0.3s ease-in;
      &:hover {
        color: ${(props) => props.theme.accentColor};
      }
      img {
        width: 2rem;
        height: 2rem;
      }
    }
  }
`;

const CoinsPage = () => {
  const { isLoading, data: coins } = useQuery({
    queryKey: ["coins"],
    queryFn: () => fetchCoins(),
  });
  return (
    <Container>
      <Header>
        <h1>Coins</h1>
      </Header>
      <CoinList>
        {isLoading && <p>Loading...</p>}
        {!isLoading &&
          coins?.map((coin) => (
            <li key={coin.id}>
              <Link
                to={`/${coin.id}`}
                state={{ name: coin.name }}>
                <img
                  src={`https://cryptoicon-api.pages.dev/api/icon/${coin.symbol.toLowerCase()}`}
                  alt={coin.symbol}
                />
                {coin.name} &rarr;
              </Link>
            </li>
          ))}
      </CoinList>
    </Container>
  );
};

export default CoinsPage;
