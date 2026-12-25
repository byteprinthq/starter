import './styles.css';
import { definePterodactylExtension } from '@pterodactyl/sdk';
import { useOpen } from './plans';

export default definePterodactylExtension({
    setup({ screens }) {
        screens.register('main', () => import('./Page'), {
            // The extension Plans may have closed this one on a server. Without Plans it is always open.
            visible: ({ server }) => useOpen('starter', server),
        });
    },
});
