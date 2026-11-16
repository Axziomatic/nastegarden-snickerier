import * as migration_20261026_132807_initial from './20261026_132807_initial';
import * as migration_20261026_144023_mobler_tree_story from './20261026_144023_mobler_tree_story';
import * as migration_20261026_151447_bestallning_fields from './20261026_151447_bestallning_fields';
import * as migration_20261026_155038_seo_and_address from './20261026_155038_seo_and_address';
import * as migration_20261116_141054_startsida_featured_logo_tagline from './20261116_141054_startsida_featured_logo_tagline';

export const migrations = [
  {
    up: migration_20261026_132807_initial.up,
    down: migration_20261026_132807_initial.down,
    name: '20261026_132807_initial',
  },
  {
    up: migration_20261026_144023_mobler_tree_story.up,
    down: migration_20261026_144023_mobler_tree_story.down,
    name: '20261026_144023_mobler_tree_story',
  },
  {
    up: migration_20261026_151447_bestallning_fields.up,
    down: migration_20261026_151447_bestallning_fields.down,
    name: '20261026_151447_bestallning_fields',
  },
  {
    up: migration_20261026_155038_seo_and_address.up,
    down: migration_20261026_155038_seo_and_address.down,
    name: '20261026_155038_seo_and_address',
  },
  {
    up: migration_20261116_141054_startsida_featured_logo_tagline.up,
    down: migration_20261116_141054_startsida_featured_logo_tagline.down,
    name: '20261116_141054_startsida_featured_logo_tagline'
  },
];
