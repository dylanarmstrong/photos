import type { Response } from 'express';
import { renderToString } from 'react-dom/server';

import type { Album } from './album.js';
import { AlbumPage } from './pages/album/index.js';
import { DetailsPage } from './pages/details/index.js';
import { HomePage } from './pages/home/index.js';
import { StatusPage } from './pages/status.js';
import type { Photo } from './photo.js';

type RenderOptions =
  | {
      page: 'album';
      properties: {
        album: Album;
        nextPage: number;
        page: number;
        pages: number;
        prevPage: number;
      };
    }
  | {
      page: 'details';
      properties: {
        photo: Photo;
        nextPage: number | undefined;
        prevPage: number | undefined;
        prevUrl: string;
      };
    }
  | {
      page: 'home';
      properties: {
        albums: Album[];
      };
    };

const sendStatus = (response: Response, status: number) => {
  const html = renderToString(<StatusPage status={String(status)} />);
  response.status(status).send(
    `<!DOCTYPE html>
    ${html}`,
  );
};

const render = (response: Response, options: RenderOptions) => {
  const html = ['<!DOCTYPE html>'];
  const { page, properties } = options;
  switch (page) {
    case 'album': {
      html.push(
        renderToString(
          <AlbumPage
            album={properties.album}
            nextPage={String(properties.page + 1)}
            page={properties.page}
            pages={properties.pages}
            prevPage={String(properties.page - 1)}
          />,
        ),
      );
      break;
    }

    case 'details': {
      html.push(
        renderToString(
          <DetailsPage
            nextPage={
              properties.nextPage === undefined
                ? undefined
                : String(properties.nextPage)
            }
            photo={properties.photo}
            prevPage={
              properties.prevPage === undefined
                ? undefined
                : String(properties.prevPage)
            }
            prevUrl={properties.prevUrl}
          />,
        ),
      );
      break;
    }

    default: {
      html.push(renderToString(<HomePage albums={properties.albums} />));
      break;
    }
  }

  response.send(html.join('\n'));
};

export { render, sendStatus };
