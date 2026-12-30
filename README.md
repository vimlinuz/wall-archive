<div align="center">
<img src="./.github/assets/transparent.png" width="20%"/>
</div>

# Wallpaper Archive

[**Browse the wallpaper gallery**](https://vimlinuz.github.io/wall-archive/) · [View all files](./wallpapers/)

A personal collection of desktop wallpapers gathered from artists and repositories across the web.

## Download a wallpaper

Open the gallery and select a preview to see the full-resolution image in a new tab. Right-click the image and choose **Save image as…**.

To download a single wallpaper from the terminal, copy its link from the gallery and use `curl`. This example saves the first image in the collection to your current directory.

```sh
curl -fLO https://raw.githubusercontent.com/vimlinuz/wall-archive/main/wallpapers/All_limits_are_self_imposed.jpg
```

## Use the collection with Nix

On x86-64 or ARM64 Linux, build the default package with flakes enabled.

```sh
nix build github:vimlinuz/wall-archive
```

The wallpapers are available under `./result/wallpapers/`.

### Home Manager

To manage the collection through your own flake, add this input inside the top-level attribute set in `flake.nix`.

```nix
inputs.wall-archive = {
  url = "github:vimlinuz/wall-archive";
  inputs.nixpkgs.follows = "nixpkgs";
};
```

If you pass `inputs` to your Home Manager modules through `extraSpecialArgs`, this module links the images into `~/Pictures/wallpaper-archive/`.

```nix
{ inputs, ... }:
{
  home.file."Pictures/wallpaper-archive" = {
    source = "${inputs.wall-archive}/wallpapers";
    recursive = true;
  };
}
```

You can also point a wallpaper picker directly at `"${inputs.wall-archive}/wallpapers"`. See my [Rofi wallpaper selector](https://github.com/vimlinuz/nixos/blob/main/homes/santosh/modules/scripts/rofi-wallpaper-selector.nix) for an example.

## Update the gallery

Add images directly to [`wallpapers/`](./wallpapers/). When changes to that directory reach `main`, GitHub Actions regenerates the gallery index with each image’s path and dimensions.

To rebuild the index locally, install ImageMagick and jq, then run this command from the repository root.

```sh
bash scripts/generate_json.sh
```

## Credits and usage

The wallpapers belong to their original creators. This collection is for personal use only. Please obtain permission from the original creator before redistributing an image or using it commercially.

If you own an image and would like credit or removal, [open an issue](https://github.com/vimlinuz/wall-archive/issues/new) with the filename or gallery link.
