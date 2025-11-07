import {
  Link,
  Outlet,
  useLocation,
  useMatch,
  useParams,
} from "react-router-dom";
import styled from "styled-components";
import { useQuery } from "@tanstack/react-query";

import Header from "../../components/Header";
import { fetchCoinInfo, fetchCoinPrice } from "../../utils/api";

const Container = styled.div`
  padding: 0 20px;
  margin: auto;
`;
const Overview = styled.div`
  display: flex;
  justify-content: space-between;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 10px 20px;
  border-radius: 10px;
`;
const OverviewItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  span:first-child {
    font-size: 10px;
    font-weight: 400;
    text-transform: uppercase;
    margin-bottom: 5px;
  }
`;
const Description = styled.p`
  margin: 20px 0px;
`;
const Tabs = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin: 25px 0px;
  gap: 10px;
`;
const Tab = styled.span<{ $isActive: boolean }>`
  text-align: center;
  text-transform: uppercase;
  font-size: 12px;
  font-weight: 400;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 7px 0px;
  border-radius: 10px;
  color: ${(props) =>
    props.$isActive ? props.theme.accentColor : props.theme.textColor};
  a {
    display: block;
  }
`;

const CoinPage = () => {
  const { state } = useLocation();
  const { coinId } = useParams<{ coinId: string }>();
  const priceMatch = useMatch(`/${coinId}/price`);
  const chartMatch = useMatch(`/${coinId}/chart`);
  // const { isLoading, info, price } = useFetchCoin(coinId as string);
  const { isLoading: isLoadingInfo, data: info } = useQuery({
    queryKey: ["info", `${coinId}`],
    queryFn: () => fetchCoinInfo(coinId!),
  });
  const { isLoading: isLoadingPrice, data: price } = useQuery({
    queryKey: ["price", `${coinId}`],
    queryFn: () => fetchCoinPrice(coinId!),
  });
  const isLoading = isLoadingInfo || isLoadingPrice;

  return (
    <Container>
      <Header>
        <h1>
          {state?.name ? state.name : isLoading ? "Loading..." : info?.name}
        </h1>
      </Header>
      {isLoading && <p>Loading...</p>}
      {!isLoading && (
        <>
          <Overview>
            <OverviewItem>
              <span>Rank:</span>
              <span>{info?.rank}</span>
            </OverviewItem>
            <OverviewItem>
              <span>Symbol:</span>
              <span>${info?.symbol}</span>
            </OverviewItem>
            <OverviewItem>
              <span>Open Source:</span>
              <span>{info?.open_source ? "Yes" : "No"}</span>
            </OverviewItem>
          </Overview>
          <Description>{info?.description}</Description>
          <Overview>
            <OverviewItem>
              <span>Total Suply:</span>
              <span>{price?.total_supply}</span>
            </OverviewItem>
            <OverviewItem>
              <span>Max Supply:</span>
              <span>{price?.max_supply}</span>
            </OverviewItem>
          </Overview>
          <Tabs>
            <Tab $isActive={chartMatch !== null}>
              <Link
                to={`/${coinId}/chart`}
                state={{
                  coinId,
                  coinName: state?.name ? state?.name : info?.name,
                }}>
                Chart
              </Link>
            </Tab>
            <Tab $isActive={priceMatch !== null}>
              <Link to={`/${coinId}/price`}>Price</Link>
            </Tab>
          </Tabs>
          <Outlet context={{ price }} />
        </>
      )}
    </Container>
  );
};

export default CoinPage;
