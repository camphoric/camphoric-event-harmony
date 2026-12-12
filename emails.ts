import fs from 'fs';

import type { GroupEmail } from '@camphoric/camphoric-event-import-spec';

import { packagePath } from './packagePath.ts';

function readFile(filename: string): string {
  return fs.readFileSync(packagePath('emails', filename)).toString();
}

// Camp Harmony's group emails (SPEC §8.9). Each is matched to the event's saved
// group email by its name, so renaming one imports it as a new email.
const emails: GroupEmail[] = [
  {
    // Formerly sent from random-scripts' camper_confirmation.j2 (#8)
    name: 'Housing Assignment (send Dec 15)',
    subject: 'Camp Harmony Housing Assignment and important info',
    body: readFile('Housing-Assignment.j2'),
    // One email per camper, with their own lodging and nights. Camphoric
    // releases up to v0.21 send an address only once, so a camper who shares
    // an address with an earlier one is skipped (listed as a duplicate in the
    // audience); camphoric/camphoric#1062 sends each camper their own.
    recipient_source: 'campers',
    // Only campers who have been housed: the audience lists the others
    filter_expression: 'camper.lodging',
  },
];

export default emails;
