import { useOutletContext } from "react-router-dom";
import styled from "styled-components";

import type { Price } from "../../../types/data";

const Container = styled.div`
  padding: 20px;
`;

const CurrentPrice = styled.div`
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 20px;
  text-align: center;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
`;

const Item = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  span {
    font-size: 12px;
    color: #888;
  }
`;

const Change = styled.div<{ positive: boolean }>`
  font-size: 14px;
  font-weight: 600;
  color: ${(props) => (props.positive ? "#00b746" : "#ef403c")};
`;

const PricePage = () => {
  const { price } = useOutletContext<{ price: Price }>();

  console.log();
  return (
    <Container>
      <CurrentPrice>${price.quotes.USD.price.toLocaleString()}</CurrentPrice>
      <Grid>
        <Item>
          <span>1h</span>
          <Change positive={price.quotes.USD.percent_change_1h > 0}>
            {price.quotes.USD.percent_change_1h.toFixed(2)}%
          </Change>
        </Item>
        <Item>
          <span>24h</span>
          <Change positive={price.quotes.USD.percent_change_24h > 0}>
            {price.quotes.USD.percent_change_24h.toFixed(2)}%
          </Change>
        </Item>
        <Item>
          <span>7d</span>
          <Change positive={price.quotes.USD.percent_change_7d > 0}>
            {price.quotes.USD.percent_change_7d.toFixed(2)}%
          </Change>
        </Item>
        <Item>
          <span>30d</span>
          <Change positive={price.quotes.USD.percent_change_30d > 0}>
            {price.quotes.USD.percent_change_30d.toFixed(2)}%
          </Change>
        </Item>
        <Item>
          <span>1y</span>
          <Change positive={price.quotes.USD.percent_change_1y > 0}>
            {price.quotes.USD.percent_change_1y.toFixed(2)}%
          </Change>
        </Item>
      </Grid>
    </Container>
  );
};
export default PricePage;
