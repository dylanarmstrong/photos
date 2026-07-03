import { months } from './constants.js';
import type { Photo } from './photo.js';
import type { ParsedAlbum } from './schemas/album.js';

class Album {
  private readonly _count: number;
  private readonly _month: string;
  readonly _disabled: boolean;
  readonly country: string;
  readonly name: string;
  readonly photos: Photo[];
  readonly year: string;

  constructor(row: ParsedAlbum) {
    this._count = row.count;
    this._disabled = row.disabled;
    this._month = row.month;
    this.country = row.country;
    this.name = row.album;
    this.photos = [];
    this.year = row.year;
  }

  addPhoto(photo: Photo) {
    this.photos.push(photo);
  }

  get count() {
    const { length } = this.photos;
    if (length === 0) {
      return this._count;
    }
    return length;
  }

  get disabled() {
    return this._disabled || this.count === 0;
  }

  get header() {
    const { country, month, year } = this;
    return `${country} ${year} - ${month}`;
  }

  get month() {
    const month = Math.trunc(Number(this._month));
    if (Number.isNaN(month)) {
      // Month is weird
      return this._month;
    }
    return months[month - 1] || '-';
  }
}

export { Album };
