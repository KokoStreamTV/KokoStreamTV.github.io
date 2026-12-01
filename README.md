<div align="center">
  <img src="assets/koko.svg" alt="Koko icon" width="256" />
  <h1 align="center">Koko website</h1>
  <h4 align="center">The Koko product page at <a href="https://koko.lizardbyte.dev/">koko.lizardbyte.dev</a>.</h4>
</div>

<div align="center">
  <a href="https://sonarcloud.io/project/overview?id=KokoStreamTV_KokoStreamTV.github.io"><img src="https://img.shields.io/sonar/quality_gate/KokoStreamTV_KokoStreamTV.github.io.svg?server=https%3A%2F%2Fsonarcloud.io&amp;style=for-the-badge&amp;logo=sonarqubecloud&amp;label=sonarcloud" alt="SonarCloud"></a>
</div>

GitHub Actions builds `master` with Jekyll and publishes it through GitHub Pages. Keep `CNAME` at the repository root.

## Development

Use the [Jackal build instructions](https://github.com/LizardByte/jackal/blob/master/docs/build-and-preview.md)
to build from source with the shared bundle.
In a pull request, the Jackal preview comment links to the exact rendered build. Run the project site checks with `npm test`.

The theme follows the device preference until the visitor selects a light or dark mode. The selection is
stored locally when storage is available and still works for the current page when storage is blocked.
Navigation, project links, documentation, and donations work without JavaScript.

Koko is in early development. Keep the website's project status and capability descriptions consistent with
[Koko](https://github.com/KokoStreamTV/Koko). The media illustration is original artwork, not an application demo.

## Hosting

The custom domain is `koko.lizardbyte.dev`, with its CNAME pointing to `kokostreamtv.github.io`.
Enable HTTPS enforcement after GitHub provisions the certificate. This organization website owns the hostname;
project Pages sites can inherit it at their repository paths without setting another custom domain.

## Assets and licensing

The original website code and illustration use [AGPL-3.0-only](LICENSE). Source is linked in the website footer.
See [ASSETS.md](ASSETS.md) for the existing logo and font terms. Koko's application license is unchanged.
