import { Outlet } from "react-router-dom";
import styled from "styled-components";
import Navigation from "../../components/Navigation";

const Container = styled.div`
  max-width: 480px;
  margin: auto;
`;

const RootLayout = () => {
  return (
    <Container>
      <Navigation />
      <Outlet />
    </Container>
  );
};

export default RootLayout;
