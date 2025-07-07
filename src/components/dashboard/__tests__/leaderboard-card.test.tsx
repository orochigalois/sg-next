import { render, screen, fireEvent } from '@testing-library/react';
import { LeaderboardCard } from '../leaderboard-card';

// Mock UI components
jest.mock('@/components/ui/card', () => ({
  Card: ({ children, className, ...props }: any) => (
    <div className={className} {...props} data-testid="card">
      {children}
    </div>
  ),
  CardHeader: ({ children, className, ...props }: any) => (
    <div className={className} {...props} data-testid="card-header">
      {children}
    </div>
  ),
  CardContent: ({ children, className, ...props }: any) => (
    <div className={className} {...props} data-testid="card-content">
      {children}
    </div>
  ),
  CardTitle: ({ children, className, ...props }: any) => (
    <h3 className={className} {...props} data-testid="card-title">
      {children}
    </h3>
  ),
  CardDescription: ({ children, className, ...props }: any) => (
    <p className={className} {...props} data-testid="card-description">
      {children}
    </p>
  ),
}));

// Mock Lucide React icons
jest.mock('lucide-react', () => ({
  Trophy: (props: any) => (
    <div {...props} data-testid="trophy-icon">
      Trophy
    </div>
  ),
  Star: (props: any) => (
    <div {...props} data-testid="star-icon">
      Star
    </div>
  ),
  ChevronDown: (props: any) => (
    <div {...props} data-testid="chevron-down-icon">
      ChevronDown
    </div>
  ),
  ChevronUp: (props: any) => (
    <div {...props} data-testid="chevron-up-icon">
      ChevronUp
    </div>
  ),
}));

describe('LeaderboardCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with initial collapsed state', () => {
    render(<LeaderboardCard />);

    // Check if the main elements are rendered
    expect(screen.getByText('Leaderboard')).toBeInTheDocument();
    expect(screen.getByText('See how you rank against other players')).toBeInTheDocument();

    // Check Trophy icon
    expect(screen.getByTestId('trophy-icon')).toBeInTheDocument();

    // Should show ChevronDown icon when collapsed
    expect(screen.getByTestId('chevron-down-icon')).toBeInTheDocument();
    expect(screen.queryByTestId('chevron-up-icon')).not.toBeInTheDocument();

    // Content should not be visible initially (check by looking for leaderboard entries)
    expect(screen.queryByText('Grace')).not.toBeInTheDocument();
    expect(screen.queryByText('David')).not.toBeInTheDocument();
    expect(screen.queryByText('Alex')).not.toBeInTheDocument();
  });

  it('expands when header is clicked', () => {
    render(<LeaderboardCard />);

    // Click on the header to expand (use the area with cursor-pointer class)
    const header = screen.getByText('Leaderboard').closest('[class*="cursor-pointer"]');
    fireEvent.click(header!);

    // Should show ChevronUp icon when expanded
    expect(screen.getByTestId('chevron-up-icon')).toBeInTheDocument();
    expect(screen.queryByTestId('chevron-down-icon')).not.toBeInTheDocument();

    // Content should now be visible (check for leaderboard data)
    expect(screen.getByText('Grace')).toBeInTheDocument();
    expect(screen.getByText('David')).toBeInTheDocument();
    expect(screen.getByText('Alex')).toBeInTheDocument();
  });

  it('collapses when header is clicked again', () => {
    render(<LeaderboardCard />);

    const header = screen.getByText('Leaderboard').closest('[class*="cursor-pointer"]');

    // First click to expand
    fireEvent.click(header!);
    expect(screen.getByText('Grace')).toBeInTheDocument();
    expect(screen.getByTestId('chevron-up-icon')).toBeInTheDocument();

    // Second click to collapse
    fireEvent.click(header!);
    expect(screen.queryByText('Grace')).not.toBeInTheDocument();
    expect(screen.getByTestId('chevron-down-icon')).toBeInTheDocument();
  });

  it('displays leaderboard data when expanded', () => {
    render(<LeaderboardCard />);

    // Expand the card
    const header = screen.getByText('Leaderboard').closest('[class*="cursor-pointer"]');
    fireEvent.click(header!);

    // Check if all players are displayed
    expect(screen.getByText('Grace')).toBeInTheDocument();
    expect(screen.getByText('Score: 3220 points')).toBeInTheDocument();
    expect(screen.getByText('# 1')).toBeInTheDocument();

    expect(screen.getByText('David')).toBeInTheDocument();
    expect(screen.getByText('Score: 3120 points')).toBeInTheDocument();
    expect(screen.getByText('# 2')).toBeInTheDocument();

    expect(screen.getByText('Alex')).toBeInTheDocument();
    expect(screen.getByText('Score: 220 points')).toBeInTheDocument();
    expect(screen.getByText('# 3')).toBeInTheDocument();

    // Check if star icons are present for each player
    const starIcons = screen.getAllByTestId('star-icon');
    expect(starIcons).toHaveLength(3);
  });

  it('applies correct styling classes', () => {
    render(<LeaderboardCard />);

    // Check main card styling using data-slot
    const card = screen.getByText('Leaderboard').closest('[data-slot="card"]');
    expect(card).toHaveClass('hover:shadow-lg', 'transition-shadow');

    // Check header styling
    const header = screen.getByText('Leaderboard').closest('[class*="cursor-pointer"]');
    expect(header).toHaveClass('cursor-pointer');

    // Expand to check content styling
    fireEvent.click(header!);

    // Check if Alex's entry (3rd place) has special styling
    // Alex is in a div with the gradient background classes
    const alexText = screen.getByText('Alex');
    const alexGradientDiv = alexText.closest('.bg-gradient-to-r');
    expect(alexGradientDiv).toHaveClass(
      'bg-gradient-to-r',
      'from-yellow-50',
      'to-orange-50'
    );

    // Check if Alex's rank has special text color
    const alexRank = screen.getByText('# 3');
    expect(alexRank).toHaveClass('text-yellow-600');
  });

  it('maintains state correctly through multiple interactions', () => {
    render(<LeaderboardCard />);

    const header = screen.getByText('Leaderboard').closest('[class*="cursor-pointer"]');

    // Initial state - collapsed
    expect(screen.queryByText('Grace')).not.toBeInTheDocument();

    // Expand
    fireEvent.click(header!);
    expect(screen.getByText('Grace')).toBeInTheDocument();

    // Collapse
    fireEvent.click(header!);
    expect(screen.queryByText('Grace')).not.toBeInTheDocument();

    // Expand again
    fireEvent.click(header!);
    expect(screen.getByText('Grace')).toBeInTheDocument();
  });

  it('has accessible structure', () => {
    render(<LeaderboardCard />);

    // Check that the header is clickable
    const header = screen.getByText('Leaderboard').closest('[class*="cursor-pointer"]');
    expect(header).toHaveClass('cursor-pointer');

    // Expand and check content structure
    fireEvent.click(header!);

    // Check that player information is properly structured
    expect(screen.getByText('Grace')).toBeInTheDocument();
    expect(screen.getByText('David')).toBeInTheDocument();
    expect(screen.getByText('Alex')).toBeInTheDocument();

    // Check that scores are displayed
    expect(screen.getByText('Score: 3220 points')).toBeInTheDocument();
    expect(screen.getByText('Score: 3120 points')).toBeInTheDocument();
    expect(screen.getByText('Score: 220 points')).toBeInTheDocument();

    // Check that rankings are displayed
    expect(screen.getByText('# 1')).toBeInTheDocument();
    expect(screen.getByText('# 2')).toBeInTheDocument();
    expect(screen.getByText('# 3')).toBeInTheDocument();
  });

  it('renders all required icons', () => {
    render(<LeaderboardCard />);

    // Trophy icon should always be visible
    expect(screen.getByTestId('trophy-icon')).toBeInTheDocument();

    // ChevronDown should be visible when collapsed
    expect(screen.getByTestId('chevron-down-icon')).toBeInTheDocument();

    // Expand to check other icons
    const header = screen.getByText('Leaderboard').closest('[class*="cursor-pointer"]');
    fireEvent.click(header!);

    // ChevronUp should be visible when expanded
    expect(screen.getByTestId('chevron-up-icon')).toBeInTheDocument();

    // All star icons should be visible
    const starIcons = screen.getAllByTestId('star-icon');
    expect(starIcons).toHaveLength(3);
  });
});
