import { render, screen } from "@testing-library/react";
import FormularioLogin from "../components/FormularioLogin";

test("el botón de Login está deshabilitado inicialmente", () => {
  render(<FormularioLogin />);
  const botonLogin = screen.getByRole("button", { name: /login/i });
  expect(botonLogin).toBeDisabled();
});
