import Database from 'better-sqlite3';

import { Album } from './album.js';
import { Photo } from './photo.js';

import { parseAlbumSchema } from './schemas/album.js';
import { parseExifSchema } from './schemas/exif.js';
import { filterUndefined } from './utilities.js';

const database = new Database('../../images.db', {
  readonly: true,
  fileMustExist: true,
});

const stmtGetAlbums = database.prepare(`
  WITH grouped AS (
    SELECT
      a.id AS id,
      COUNT(*) AS count
    FROM exif e
    JOIN images i ON i.id = e.image_id
    JOIN albums a ON a.id = i.album_id
    WHERE i.deleted = 0
    GROUP BY a.id
  )
  SELECT
    album,
    IFNULL(a.country, '-') AS country,
    IFNULL(a.disabled, 1) AS disabled,
    IFNULL(strftime('%m', a.datetime), '-') AS month,
    IFNULL(strftime('%Y', a.datetime), '-') AS year,
    IIF(a.disabled, 0, IFNULL(g.count, 0)) AS count
  FROM albums a
  FULL OUTER JOIN grouped g ON g.id = a.id
  ORDER BY a.datetime DESC
`);

const stmtGetExif = database.prepare(`
  SELECT
    a.album AS album,
    i.file AS file,
    i.height AS height,
    i.width AS width,
    IFNULL(e.gps_latitude, '') AS gps_latitude,
    IFNULL(e.gps_latitude_ref, '') AS gps_latitude_ref,
    IFNULL(e.gps_longitude, '') AS gps_longitude,
    IFNULL(e.gps_longitude_ref, '') AS gps_longitude_ref,
    IFNULL(e.datetime, '1970-01-01 00:00:01') AS datetime,
    IFNULL(e.make, '') AS make,
    IFNULL(e.model, '') AS model,
    IFNULL(e.f_number, '') AS f_number,
    IFNULL(e.iso_speed_ratings, '') AS iso_speed_ratings,
    IFNULL(e.focal_length, '') AS focal_length,
    IFNULL(e.shutter_speed_value, '') as shutter_speed_value
  FROM exif e
  JOIN images i ON i.id = e.image_id
  JOIN albums a ON a.id = i.album_id
  WHERE
    a.album = ? AND
    a.disabled = 0 AND
    i.deleted = 0
  ORDER BY IFNULL(e.datetime, '1970-01-01 00:00:01') ASC
`);

const getAlbums = (): Album[] => {
  const rows = stmtGetAlbums
    .all()
    .map((album) => parseAlbumSchema(album))
    .filter((album) => filterUndefined(album));

  return rows.map((row) => {
    const album = new Album(row);
    const exifRows = stmtGetExif
      .all(album.name)
      .map((exif) => parseExifSchema(exif))
      .filter((exif) => filterUndefined(exif));
    for (const exifRow of exifRows) {
      album.addPhoto(new Photo(exifRow));
    }
    return album;
  });
};

export { getAlbums };
