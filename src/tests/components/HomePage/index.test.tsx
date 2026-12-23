import { MantineProvider } from '@mantine/core';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '../../customRender';

import HomePage from '../../../components/Homepage/Homepage';

vi.mock('axios', () => {
  const instance = vi.fn().mockResolvedValue({ data: { data: [] } });

  Object.assign(instance, {
    get: vi.fn().mockRejectedValue(new Error('Network disabled in tests')),
    interceptors: {
      request: { use: vi.fn() },
      response: { use: vi.fn() },
    },
  });

  return {
    default: {
      create: vi.fn(() => instance),
      get: vi.fn().mockRejectedValue(new Error('Network disabled in tests')),
    },
  };
});

describe('HomePage Component', () => {
  it('Should render the homepage', async () => {
    // je génère le rendu de mon composant <HomePage />
    render(
      <MantineProvider>
        <HomePage />
      </MantineProvider>
    );

    // je m'attends à avoir un titre nommé Actualités
    // https://testing-library.com/docs/queries/about
    await vi.waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Actualités' })).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { name: 'Bienvenue sur votre site dédié aux passionnés de cinéma !' })
      ).toBeInTheDocument();

      // je vérifie que je dispose bien d'un lien contenant le texte
      // "Garfield" menant vers la page du film
      const link = screen.getByRole('link', { name: 'Garfield' });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/films/748783');
    });
  });
});
