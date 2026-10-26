import * as migration_20261026_132807_initial from './20261026_132807_initial';

export const migrations = [
  {
    up: migration_20261026_132807_initial.up,
    down: migration_20261026_132807_initial.down,
    name: '20261026_132807_initial'
  },
];
