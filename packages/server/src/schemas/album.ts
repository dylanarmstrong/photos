import z from 'zod';

const albumSchema = z.object({
  album: z.string(),
  count: z.number(),
  country: z.string(),
  disabled: z.preprocess((value) => {
    if (typeof value === 'number') {
      return value === 1;
    }
    if (typeof value === 'boolean') {
      return value;
    }
    return true;
  }, z.boolean()),
  month: z.string(),
  year: z.string(),
});

type ParsedAlbum = z.infer<typeof albumSchema>;

const parseAlbumSchema = (value: unknown): ParsedAlbum | undefined => {
  const album = albumSchema.safeParse(value);
  if (album.success) {
    return album.data;
  }
  return undefined;
};

export { parseAlbumSchema };
export type { ParsedAlbum };
