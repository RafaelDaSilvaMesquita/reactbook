import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import PostCard from "./PostCard";

test("PostCard : le clic sur J'aime incrémente et Réinitialiser réinitialise", () => {
  // ===== PHASE ARRANGE =====
  render(
    <PostCard
      author="Alice"
      content="Hello"
      initialLikes={2}
    />
  );

  // ===== ASSERTION INITIALE =====
  expect(screen.getByText(/likes\s*:\s*2/i)).toBeInTheDocument();

  // ===== PHASE ACT : CLIC SUR "J'AIME" =====
  fireEvent.click(
    screen.getByRole("button", { name: /j’aime/i })
  );

  // ===== ASSERTION APRES INCREMENTATION =====
  expect(screen.getByText(/likes\s*:\s*3/i)).toBeInTheDocument();

  // ===== PHASE ACT : CLIC SUR "RÉINITIALISER" =====
  fireEvent.click(
    screen.getByRole("button", { name: /réinitialiser/i })
  );

  // ===== ASSERTION FINALE =====
  expect(screen.getByText(/likes\s*:\s*2/i)).toBeInTheDocument();
});
