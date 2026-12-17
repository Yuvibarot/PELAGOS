import { askConfiguredAiTutor, loadAiTutorConfig, redactTutorInput, saveAiTutorConfig } from './aiTutor';

it('disables unsafe tutor settings without persisting URL credentials', async () => {
  for (const endpoint of ['https://a:pass@example.org', 'https://example.org/chat?key=secret', 'ftp://localhost/chat']) {
    const config = { endpoint, model: 'local', enabled: true };
    saveAiTutorConfig(config);
    expect(loadAiTutorConfig()).toMatchObject({ enabled: false, endpoint: '' });
    await expect(askConfiguredAiTutor(config, 'example', 'Hello', [])).rejects.toThrow(/HTTPS/);
  }
});

it('redacts common secret formats', () => {
  expect(redactTutorInput('Authorization: Bearer example-secret password=xyz')).not.toMatch(/example-secret|xyz/);
});
