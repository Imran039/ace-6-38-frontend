/**
 * CampaignView Component Tests
 */

import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import CampaignView from "components/CampaignView";
import { AuthProvider } from "context/AuthContext";

const mockCampaign = {
  id: "1",
  title: "Test Campaign",
  description: "Test Description",
  startDate: "2024-01-01",
  endDate: "2024-12-31",
  budget: 1000,
  published: true,
  asset: {
    type: "image",
    src: "/test-image.jpg",
  },
  rewards: [
    {
      id: "r1",
      trigger: "scan",
      label: "QR Code Scan",
      amount: 5,
      limit: 100,
      claimed: 50,
    },
  ],
};

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>{component}</AuthProvider>
    </BrowserRouter>
  );
};

describe("CampaignView", () => {
  test("renders loading state", () => {
    renderWithProviders(<CampaignView loading={true} />);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  test("renders error state", () => {
    renderWithProviders(
      <CampaignView loading={false} error="Test error" />
    );
    expect(screen.getByText("Error loading campaign")).toBeInTheDocument();
    expect(screen.getByText("Test error")).toBeInTheDocument();
  });

  test("renders campaign not found", () => {
    renderWithProviders(<CampaignView campaign={null} loading={false} />);
    expect(screen.getByText("Campaign not found")).toBeInTheDocument();
  });

  test("renders campaign details", () => {
    renderWithProviders(
      <CampaignView campaign={mockCampaign} loading={false} />
    );

    expect(screen.getByText("Test Campaign")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
    expect(screen.getByText("QR Code Scan")).toBeInTheDocument();
  });

  test("renders rewards table", () => {
    renderWithProviders(
      <CampaignView campaign={mockCampaign} loading={false} />
    );

    expect(screen.getByText("Rewards")).toBeInTheDocument();
    expect(screen.getByText("$5")).toBeInTheDocument();
    expect(screen.getByText(/50 \/ 100 claimed/i)).toBeInTheDocument();
  });

  test("renders claim button for public view", () => {
    renderWithProviders(
      <CampaignView
        campaign={mockCampaign}
        loading={false}
        isPublic={true}
      />
    );

    expect(screen.getByRole("button", { name: /claim/i })).toBeInTheDocument();
  });
});

