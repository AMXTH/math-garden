import { validateTask, discussMessages, MAX_DISCUSS_MESSAGES } from './prompts';

const note = { text: 'Go deeper on 495', category: 'content', where: 'Kaprekar · step 2' };
test('discuss validation caps the thread', () => {
  const thread = Array.from({ length: MAX_DISCUSS_MESSAGES }, (_, i) => ({ role: i % 2 ? 'claude' : 'learner', text: 'x' }));
  expect(validateTask({ task: 'discuss', payload: { note, thread } })).not.toBeNull();
  expect(validateTask({ task: 'discuss', payload: { note, thread: [...thread, { role: 'learner', text: 'y' }] } })).toBeNull();
  expect(validateTask({ task: 'discuss', payload: { note, thread: [{ role: 'system', text: 'x' }] } })).toBeNull();
});
test('discuss messages alternate and end with the learner', () => {
  const m = discussMessages({ note, step: '{"id":"s2"}', thread: [{ role: 'learner', text: 'a' }, { role: 'claude', text: 'b' }, { role: 'learner', text: 'c' }] });
  expect(m.map((x) => x.role)).toEqual(['user', 'assistant', 'user']);
  expect(m[0].content).toContain('Go deeper on 495');
  expect(m[0].content).toContain('a');
  const fresh = discussMessages({ note, thread: [] });
  expect(fresh).toHaveLength(1);
  expect(fresh[0].role).toBe('user');
});
