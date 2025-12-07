/**
 * CampaignList Component Tests
 */

import { render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import CampaignList from "components/CampaignList";
import { AuthProvider } from "context/AuthContext";

const mockCampaigns = [
  {
    id: "1",
    title: "Test Campaign",
    description: "Test Description",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    published: true,
    rewards: [],
  },
];

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3001/api";

const server = setupServer(
  http.get(`${API_BASE}/campaigns`, () => {
    return HttpResponse.json(mockCampaigns);
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>{component}</AuthProvider>
    </BrowserRouter>
  );
};

describe("CampaignList", () => {
  test("renders loading state", () => {
    renderWithProviders(<CampaignList campaigns={[]} loading={true} />);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  test("renders error state", () => {
    renderWithProviders(<CampaignList campaigns={[]} loading={false} error="Test error" />);
    expect(screen.getByText("Error loading campaigns")).toBeInTheDocument();
    expect(screen.getByText("Test error")).toBeInTheDocument();
  });

  test("renders empty state", () => {
    renderWithProviders(<CampaignList campaigns={[]} loading={false} />);
    expect(screen.getByText("No campaigns found.")).toBeInTheDocument();
  });

  test("renders campaigns list", () => {
    renderWithProviders(<CampaignList campaigns={mockCampaigns} loading={false} />);
    expect(screen.getByText("Test Campaign")).toBeInTheDocument();
  });
});
