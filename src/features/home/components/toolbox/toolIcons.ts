// simple-icons marks used by the toolbox (only these are bundled). Icons: CC0, brand marks belong to their owners.
import { siGithub, siIntellijidea, siDocker, siJenkins, siGitlab, siJira, siSublimetext, siPostman, siSelenium, siFigma, siFlutter, siNextdotjs, siReact, siTypescript, siNodedotjs, siLaravel, siPostgresql, siKotlin, siSwift, siAndroidstudio, siXcode, siFirebase, siPython, siOpenai, siLangchain, siPytorch, siHuggingface, siJupyter, siGithubactions, siAmazonwebservices, siCloudflare, siGrafana, siArduino, siEspressif, siRaspberrypi, siMqtt, siNodered, siPlatformio, siCypress, siSentry } from 'simple-icons';

export const TOOL_ICONS: Record<string, { path: string; title: string }> = { siGithub, siIntellijidea, siDocker, siJenkins, siGitlab, siJira, siSublimetext, siPostman, siSelenium, siFigma, siFlutter, siNextdotjs, siReact, siTypescript, siNodedotjs, siLaravel, siPostgresql, siKotlin, siSwift, siAndroidstudio, siXcode, siFirebase, siPython, siOpenai, siLangchain, siPytorch, siHuggingface, siJupyter, siGithubactions, siAmazonwebservices, siCloudflare, siGrafana, siArduino, siEspressif, siRaspberrypi, siMqtt, siNodered, siPlatformio, siCypress, siSentry };

/** Brand colour as CSS variables: --cd (day) and --cn (night, a touch lighter so dark marks stay readable). */
export function toolColorVars(color: string) {
  const day = color === 'ink' ? 'var(--ink)' : color;
  const night = color === 'ink' ? 'var(--ink)' : `color-mix(in srgb, ${color} 72%, #fff)`;
  return { '--cd': day, '--cn': night } as Record<string, string>;
}
