// src/components/FixtureCard.test.jsx
import { render, screen } from "@testing-library/react"
import FixtureCard from "./FixtureCard"

describe("FixtureCard", () => {
  it("renders home and away teams", () => {
    render(<FixtureCard home="Arsenal" away="Chelsea" date="2025-09-04" />)

    expect(screen.getByText("Arsenal")).toBeInTheDocument()
    expect(screen.getByText("Chelsea")).toBeInTheDocument()
    expect(screen.getByText("2025-09-04")).toBeInTheDocument()
  })
})
