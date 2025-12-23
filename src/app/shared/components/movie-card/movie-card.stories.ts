import { type Meta, type StoryObj } from '@storybook/angular';

import { MovieCard } from './movie-card';
import { environment } from '@env/environment';

const mockCard = {
  "adult": false,
  "backdrop_path": "/iN41Ccw4DctL8npfmYg1j5Tr1eb.jpg",
  "genre_ids": [
      878,
      12,
      14
  ],
  "id": 83533,
  "original_language": "en",
  "original_title": "Avatar: Fire and Ash",
  "overview": "Após a devastadora guerra contra a RDA e a perda de seu filho mais velho, Jake Sully e Neytiri enfrentam uma nova ameaça em Pandora: o Povo das Cinzas, uma tribo Na'vi violenta e sedenta por poder, liderada pelo implacável Varang. A família de Jake deve lutar por sua sobrevivência e pelo futuro de Pandora em um conflito que os leva aos seus limites emocionais e físicos.",
  "popularity": 499.2281,
  "poster_path": "/m0Wx79hH2mfIp8G4eKFtb4awolB.jpg",
  "release_date": "2025-12-17",
  "title": "Avatar: Fogo e Cinzas",
  "video": false,
  "vote_average": 7.289,
  "vote_count": 453
}

const meta: Meta<MovieCard> = {
  title: 'MovieCard',
  component: MovieCard,
  tags: ['autodocs'],
  args: {
    data: mockCard
  }
};

export default meta;
type Story = StoryObj<MovieCard>;

export const Example: Story = {};

