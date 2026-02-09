{ pkgs, ... }: {
  channel = "stable-25.05";

  packages = [
    pkgs.git
    pkgs.nodejs_24
    pkgs.github-cli
  ];

  services.mongodb = {
    enable = true;
  };

  idx = {
    extensions = [
      "mongodb.mongodb-vscode"
    ];

    workspace = {
      onCreate = {
        npm-install = "npm install";
