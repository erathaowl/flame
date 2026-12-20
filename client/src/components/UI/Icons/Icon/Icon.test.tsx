import { render } from '@testing-library/react';
import { mdiCloudArrowUpOutline, mdiCancel, mdiServer } from '@mdi/js';
import { Icon } from './Icon';
import { legacyIconPaths } from './legacyIconPaths';
import { iconParser } from '../../../../utility/iconParser';

test.each([
  ['cloud-arrow-up-outline', mdiCloudArrowUpOutline],
  ['server', mdiServer],
  ['discord', legacyIconPaths.mdiDiscord],
  ['nonexistent-icon', mdiCancel],
])('renders the correct SVG path for %s', (name, path) => {
  const { container } = render(<Icon icon={iconParser(name)} />);
  expect(container.querySelector('path')?.getAttribute('d')).toBe(path);
});
