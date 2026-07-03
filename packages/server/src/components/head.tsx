import { baseUrl, developmentPort, isDevelopment } from '../constants.js';

import type { ReactNode } from 'react';

import { FavIcon } from './favicon.js';
import { Font } from './font.js';
import { Meta } from './meta.js';

type Properties = {
  readonly children?: ReactNode;
  readonly title?: string;
};

const Head = ({ children, title = 'Photo Albums' }: Properties) => (
  <head>
    <title>{title}</title>
    <Meta />
    <FavIcon />
    <Font />
    {isDevelopment ? (
      <>
        <script
          src={`http://localhost:${developmentPort}/@vite/client`}
          type="module"
        />
        <script
          src={`http://localhost:${developmentPort}/src/main.ts`}
          type="module"
        />
      </>
    ) : (
      <>
        <link href={`${baseUrl}/static/main.css`} rel="stylesheet" />
        <script src={`${baseUrl}/static/main.js`} type="module" />
      </>
    )}
    {children}
  </head>
);

export { Head };
