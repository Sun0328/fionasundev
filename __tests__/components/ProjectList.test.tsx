import { render, screen } from '@testing-library/react';
import ProjectList from '@/components/ProjectList';
import type { Project } from '@/types/project';

const mockProjects: Project[] = [
  {
    id: '1',
    title: 'GameStore',
    description: 'A modern full-stack game management application.',
    created_at: '2026-08-20T00:00:00Z',
    icon: '/icons/gamestore.png',
    link: 'https://github.com/Sun0328/gamestore',
  },
  {
    id: '2',
    title: 'PocketAAFic',
    description: 'Chrome Extension for offline reading.',
    created_at: '2026-08-20T00:00:00Z',
    link: 'https://github.com/Sun0328/pocketaafic',
  },
];

describe('ProjectList', () => {
  it('shows an empty state when there are no projects', () => {
    render(<ProjectList projects={[]} />);
    expect(screen.getByText('No projects yet.')).toBeInTheDocument();
  });

  it('renders a card for each project', () => {
    render(<ProjectList projects={mockProjects} />);
    expect(screen.getByText('GameStore')).toBeInTheDocument();
    expect(screen.getByText('PocketAAFic')).toBeInTheDocument();
    expect(
      screen.getByText('A modern full-stack game management application.')
    ).toBeInTheDocument();
  });

  it('links each card to its GitHub repo in a new tab', () => {
    render(<ProjectList projects={mockProjects} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute('href', 'https://github.com/Sun0328/gamestore');
    expect(links[0]).toHaveAttribute('target', '_blank');
    expect(links[0]).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders the project icon when provided', () => {
    render(<ProjectList projects={mockProjects} />);
    expect(screen.getByAltText('GameStore icon')).toBeInTheDocument();
    expect(screen.queryByAltText('PocketAAFic icon')).not.toBeInTheDocument();
  });
});
