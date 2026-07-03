// This is JS specific to details page
import 'leaflet/dist/leaflet.css';

import L from 'leaflet';

const createStylesheets = () => {
  const elements: NodeListOf<HTMLLinkElement> = document.querySelectorAll(
    'link[rel="preload"][as="style"]',
  );

  if (elements && elements.length > 0) {
    for (const element of elements) {
      element.rel = 'stylesheet';
    }
  }
};

const setMap = (
  mapElement: HTMLDivElement,
  nLatitude: number,
  nLongitude: number,
) => {
  // eslint-disable-next-line unicorn/no-array-callback-reference
  const map = L.map(mapElement).setView([nLatitude, nLongitude], 10);
  L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> | &copy; <a href="https://carto.com/attributions">CARTO</a>',
      maxZoom: 20,
      subdomains: 'abcd',
    },
  ).addTo(map);
  L.Icon.Default.imagePath = '/photos/static/';
  L.marker([nLatitude, nLongitude]).addTo(map);
};

const createMap = () => {
  const mapElement = document.querySelector<HTMLDivElement>('#map');
  if (mapElement) {
    const nLatitude = Number(mapElement.dataset['latitude'] || 'NaN');
    const nLongitude = Number(mapElement.dataset['longitude'] || 'NaN');
    if (!Number.isNaN(nLatitude) && !Number.isNaN(nLongitude)) {
      setMap(mapElement, nLatitude, nLongitude);
    }
  }
};

// Convert preloaded leaflet styles
const load = () => {
  createStylesheets();
  createMap();

  window.removeEventListener('load', load);
};

window.addEventListener('load', load);
