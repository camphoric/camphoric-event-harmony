import { describe, expect, it } from '@jest/globals';

import event from '../index.ts';
import emails from '../emails.ts';

// Camp Harmony's group emails. The server renders them; here we check what
// the importer and the server's markdown would otherwise get wrong silently.
describe('the group emails', () => {
  it('are part of the event', () => {
    expect(event.data.email_templates).toBe(emails);
  });

  it('include the housing assignment, sent to each camper', () => {
    const housing = emails.find(email => email.name === 'Housing Assignment (send Dec 15)');
    expect(housing?.recipient_source).toBe('campers');
    expect(housing?.subject).toBe('Camp Harmony Housing Assignment and important info');
    expect(housing?.filter_expression).toBe('camper.lodging');
  });

  describe.each(emails.map(email => [email.name, email] as const))('%s', (_name, email) => {
    it('has a subject and a body', () => {
      expect(email.subject.trim()).not.toBe('');
      expect(email.body.trim()).not.toBe('');
    });

    // Markdown is rendered safely, so raw HTML would be dropped from the email
    it('uses no raw HTML', () => {
      expect(email.body).not.toMatch(/<\/?(div|span|p|br|strong|em|u)\b/i);
    });

    // The camp's year and nights come from the event. (Its other dates, such as
    // deadlines, are text to review each year.)
    it('writes no camp year or night of its own', () => {
      expect(email.body).not.toMatch(/\b20\d\d-\d\d\b|\b\d{1,2}\/\d{1,2}\b/);
    });
  });
});
