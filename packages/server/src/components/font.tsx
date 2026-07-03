import { baseUrl } from '../constants.js';

const Font = () => (
  <>
    <link
      as="font"
      crossOrigin="anonymous"
      href={`${baseUrl}/static/poppins-latin-400-normal.woff`}
      rel="preload"
      type="font/woff"
    />
    <link
      as="font"
      crossOrigin="anonymous"
      href={`${baseUrl}/static/poppins-latin-400-normal.woff2`}
      rel="preload"
      type="font/woff2"
    />
    <link
      as="font"
      crossOrigin="anonymous"
      href={`${baseUrl}/static/poppins-latin-700-normal.woff`}
      rel="preload"
      type="font/woff"
    />
    <link
      as="font"
      crossOrigin="anonymous"
      href={`${baseUrl}/static/poppins-latin-700-normal.woff2`}
      rel="preload"
      type="font/woff2"
    />
  </>
);

export { Font };
