import { useContext } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { themeContext } from "../context/themeContext";

const Container = styled.nav`
  display: flex;
  justify-content: space-between;
  padding: 20px 0;
  a {
    font-weight: 800;
    transition: color 0.2s linear;
    &:hover {
      color: ${(props) => props.theme.accentColor};
    }
  }
`;
const ToggleButton = styled.button``;

const Navigation = () => {
  const themeCtx = useContext(themeContext);

  const buttonText = themeCtx.currentTheme === "light" ? "dark" : "light";
  const onToggleClick = () => themeCtx.onToggle();

  return (
    <Container>
      <ul>
        <li>
          <Link to={"/"}>Home</Link>
        </li>
      </ul>
      <ToggleButton onClick={onToggleClick}>{buttonText}</ToggleButton>
    </Container>
  );
};
export default Navigation;
