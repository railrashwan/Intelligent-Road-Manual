import {Config} from '@remotion/cli/config';

// PNG frames are required for the transparent `Overlay` render; keeping it as
// the global default means a stray `remotion render` can never silently drop
// the alpha channel.
Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);

// The cutaways are flat vector art. Higher quality costs nothing here and keeps
// the Arabic type edges clean at 1080 wide.
Config.setChromiumOpenGlRenderer('angle');
