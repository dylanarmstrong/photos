import z from 'zod';

const exifSchema = z.object({
  album: z.string(),
  datetime: z.string(),
  f_number: z.string(),
  file: z.string(),
  focal_length: z.string(),
  gps_latitude: z.string(),
  gps_latitude_ref: z.string(),
  gps_longitude: z.string(),
  gps_longitude_ref: z.string(),
  height: z.number(),
  iso_speed_ratings: z.string(),
  make: z.string(),
  model: z.string(),
  shutter_speed_value: z.string(),
  width: z.number(),
});

type ParsedExif = z.infer<typeof exifSchema>;

const parseExifSchema = (value: unknown): ParsedExif | undefined => {
  const exif = exifSchema.safeParse(value);
  if (exif.success) {
    return exif.data;
  }
  return undefined;
};

export { parseExifSchema };
export type { ParsedExif };
