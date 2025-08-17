import { fireEvent, render, screen } from "@testing-library/react";
import FormularioLogin from "../components/FormularioLogin";

test("el botón de Login está habilitado cuando tiene datos", () => {
  render(<FormularioLogin />);
  const usuarioInput = screen.getByPlaceholderText(/usuario/i);
  const passwordInput = screen.getByPlaceholderText(/contraseña/i);
  const botonLogin = screen.getByRole("button", { name: /login/i });

  fireEvent.change(usuarioInput, { target: { value: "Usuario" } });
  fireEvent.change(passwordInput, { target: { value: "Contraseña" } });

  expect(botonLogin).toBeEnabled();
});
