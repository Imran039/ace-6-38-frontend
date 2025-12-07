/**
 * CampaignForm Component Tests
 */

import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import CampaignForm from "components/CampaignForm";
import { AuthProvider } from "context/AuthContext";

const mockCampaign = {
  id: "1",
  title: "Test Campaign",
  description: "Test Description",
  startDate: "2024-01-01",
  endDate: "2024-12-31",
  budget: 1000,
  published: false,
  rewards: [],
};

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>{component}</AuthProvider>
    </BrowserRouter>
  );
};

describe("CampaignForm", () => {
  const mockOnSubmit = jest.fn();
  const mockOnCancel = jest.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
    mockOnCancel.mockClear();
  });

  test("renders form fields", () => {
    renderWithProviders(
      <CampaignForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />
    );

    expect(screen.getByLabelText(/campaign title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/start date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/end date/i)).toBeInTheDocument();
  });

  test("validates required fields", async () => {
    renderWithProviders(
      <CampaignForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />
    );

    const submitButton = screen.getByRole("button", { name: /create campaign/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/title is required/i)).toBeInTheDocument();
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  test("calls onSubmit with form data", async () => {
    renderWithProviders(
      <CampaignForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />
    );

    fireEvent.change(screen.getByLabelText(/campaign title/i), {
      target: { value: "New Campaign" },
    });
    fireEvent.change(screen.getByLabelText(/start date/i), {
      target: { value: "2024-01-01" },
    });
    fireEvent.change(screen.getByLabelText(/end date/i), {
      target: { value: "2024-12-31" },
    });

    // Add a reward
    const addRewardButton = screen.getByRole("button", { name: /add reward/i });
    fireEvent.click(addRewardButton);

    const submitButton = screen.getByRole("button", { name: /create campaign/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalled();
    });
  });

  test("calls onCancel when cancel button is clicked", () => {
    renderWithProviders(
      <CampaignForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />
    );

    const cancelButton = screen.getByRole("button", { name: /cancel/i });
    fireEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalled();
  });

  test("populates form with campaign data when editing", () => {
    renderWithProviders(
      <CampaignForm
        campaign={mockCampaign}
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByDisplayValue("Test Campaign")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Test Description")).toBeInTheDocument();
  });
});

