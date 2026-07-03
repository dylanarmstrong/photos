import { Picture } from '../../components/picture.js';
import { baseUrl, imagesPerPage } from '../../constants.js';
import { Data } from './data.js';

import type { Photo } from '../../photo.js';

type Properties = {
  readonly albumName: string;
  readonly index: number;
  readonly page: number;
  readonly photo: Photo;
};

const ViewPhoto = ({ albumName, index, page, photo }: Properties) => (
  <div
    className="relative flex h-auto flex-col self-end overflow-hidden"
    key={photo.file}
  >
    <figure>
      <a
        aria-label={`Click to see details for image #${index + 1}`}
        className="group"
        href={`${baseUrl}/${albumName}/details/${(page - 1) * imagesPerPage + index}`}
      >
        <Picture
          className={{
            img: 'relative max-h-full w-full rounded-t rounded-b-none border border-black md:rounded-b',
          }}
          pageName="album"
          photo={photo}
          size={320}
        />
        <Data component="div" photo={photo} />
      </a>
      <Data component="figcaption" photo={photo} />
    </figure>
  </div>
);

export { ViewPhoto };
