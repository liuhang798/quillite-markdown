# Desktop build resources

Wails reads these files when building the desktop app. The platform resources are source files with project-specific behavior, not disposable caches. In particular, do not delete the installer scripts or regenerate them from a stock template.

| Path | Purpose |
|---|---|
| [appicon.png](appicon.png), [appicon.ico](appicon.ico) | Application icons used by the desktop build. |
| [darwin/](darwin/) | Bundle metadata, product name, privacy descriptions and development settings for macOS. |
| [windows/](windows/) | Main executable icon, manifest, version information and installer configuration. |
| [windows/installer/project.nsi](windows/installer/project.nsi) | Windows installer and uninstaller, including checks that protect user files. |
| `bin/` | Generated binaries and installers. Keep prior releases outside the workspace used for `wails build -clean`. |

For the complete Windows installer, follow the [local packaging steps](../RELEASING.md#local-windows-packaging). The Wails/NSIS core alone does not include the custom launcher.
