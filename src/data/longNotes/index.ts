import { ENGLISH_LONG_NOTES } from './english';
import { EXTRA_LONG_NOTES } from './extraChapters';
import { HINDI_LONG_NOTES } from './hindi';
import { MATHS_LONG_NOTES } from './maths';
import { SANSKRIT_LONG_NOTES } from './sanskrit';
import { SCIENCE_LONG_NOTES, type ChapterLongNotes } from './science';
import { SST_LONG_NOTES } from './sst';

export const ALL_LONG_NOTES: Record<string, ChapterLongNotes> = {
  ...MATHS_LONG_NOTES,
  ...SCIENCE_LONG_NOTES,
  ...SST_LONG_NOTES,
  ...SANSKRIT_LONG_NOTES,
  ...ENGLISH_LONG_NOTES,
  ...HINDI_LONG_NOTES,
  ...EXTRA_LONG_NOTES,
};
