# Descarga todas las fotos de productos desde Wix a la carpeta img/
# Uso (Windows): clic derecho > "Ejecutar con PowerShell" dentro de la carpeta del proyecto
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force -Path img | Out-Null
$files = @(
  "c025a0_ae80bca900d5438c8fc68412a9a9a0fc~mv2.jpg",
  "c025a0_ac3c11c470144b5dad9674cf16a9a25d~mv2.jpg",
  "c025a0_4fada75ab4eb405f9a2ad7896ba71d9e~mv2.jpg",
  "c025a0_164a0f53ba9a49c696c3f0ab5e6c36e8~mv2.jpg",
  "c025a0_500e1155825a45e4afcfa0f4681a76d6~mv2.jpg",
  "c025a0_d52ac50fe4be466ca939a2a372a9806a~mv2.jpg",
  "c025a0_3ae0fb9b5b6a43e3bcd24cdb806dcb2d~mv2.jpg",
  "c025a0_4ad9aa47e81f4475b194ab55431801e9~mv2.jpg",
  "c025a0_2f97f81ac8d14394beda75feb3ca3ee4~mv2.jpg",
  "c025a0_8d6bc7c24ff44168b2b41b5dbf00ef99~mv2.jpg",
  "c025a0_0f4fcb064b3b404c87044b6ca0dee09e~mv2.jpg",
  "c025a0_6798d04b57544d85ae5af7824a4d40f3~mv2.jpg",
  "c025a0_99fd4a2d60234c009314d653c702d49f~mv2.jpg",
  "c025a0_6b0073dfd1474bfba6ccc0eccf19742a~mv2.jpg",
  "c025a0_c0d1dba030f14581a89d32bd1a129ba2~mv2.jpg",
  "c025a0_33c0c80db75e443e8335221ee18e61b8~mv2.jpg",
  "c025a0_5c96d411f7de4a068a3bf9057a20dca7~mv2.jpg",
  "c025a0_8e04946a077b42768ad66a89952bea9a~mv2.jpg",
  "c025a0_255f9cc945dd4334a76714e06f00cb77~mv2.jpg",
  "c025a0_7e1c3e8089994a0ca065b1aa5f9fc62b~mv2.jpg",
  "c025a0_75e286ed40e0454ba0a1c3ef25f91a01~mv2.jpg",
  "c025a0_890450703a144f9282fc03b390b6c27d~mv2.jpg",
  "c025a0_9eb78c84ca4b470a82c4905e59d95e13~mv2.jpg",
  "c025a0_d5501e431258425c981739e087a34e50~mv2.jpg",
  "c025a0_30a0f8689baa4eea93f4fd5db26458cf~mv2.jpg",
  "c025a0_23902ba5147a48eda1d2b20133b60c0c~mv2.jpg",
  "c025a0_57063b00ec844c5da7cf03258c8d0e30~mv2.jpg",
  "c025a0_f5e00655f4a1426a857c2c63f4b4a46f~mv2.jpg",
  "c025a0_5dac91de5fc448408b9a137ccb23c22a~mv2.jpg",
  "c025a0_a28b815c600a4437a0bd4eac6455bd91~mv2.jpg",
  "c025a0_c9b6c699e13e46b2a84bf27db8cf9fda~mv2.jpg",
  "c025a0_e34a9b0e23b646e9a15434ea609405c1~mv2.jpg",
  "c025a0_964d33b1c9a044198b91ee9c4f4c161b~mv2.jpg",
  "c025a0_caeff44e666c44aa88d3a038620d5264~mv2.jpg",
  "c025a0_f78e8befd49347e495fef2d6dfdb42cf~mv2.jpg",
  "c025a0_a3e2810ff0da40ef84a034c2486103ae~mv2.jpg",
  "c025a0_36d61abf880643d0aaf98b204eaec47b~mv2.jpg",
  "c025a0_8ee2ddf94dbf4f2baff253f0ce532b71~mv2.jpg",
  "c025a0_bdd385f7663f463f9696a03c3a467088~mv2.jpg",
  "c025a0_6992cdb0c7f342588ebd8b3f10f593c4~mv2.jpg",
  "c025a0_bafb82cd8155459c9cfeb27b802edda3~mv2.jpg",
  "c025a0_28ebebedb593482f9daac5e24faa73fd~mv2.jpg",
  "c025a0_98c9c8c4024f451e9421791d049bed66~mv2.jpg",
  "c025a0_7602f5574aa64b30bb14862252413a03~mv2.jpg",
  "c025a0_70f0819dfc114fcf8f340e33afbaae97~mv2.jpg",
  "c025a0_f1ee82807dde4752860aece21b86d576~mv2.jpg",
  "c025a0_13fa04ff976b4f11a7cf8be7fb6e1635~mv2.jpg",
  "c025a0_d7766e0c3a214d0a84093c1f54983c00~mv2.jpg",
  "c025a0_2585421374484cdc8d27eabf9cf4bb1b~mv2.jpg",
  "c025a0_7594e62c0d1c4118ad24edf19ffe8916~mv2.jpg"
)
foreach ($f in $files) {
  $dest = Join-Path "img" $f
  if (-not (Test-Path $dest)) {
    Write-Host "Descargando $f"
    Invoke-WebRequest -Uri ("https://static.wixstatic.com/media/" + $f + "/v1/fill/w_1200,h_1500,al_c,q_85,enc_auto/" + $f) -OutFile $dest
  }
}
Write-Host "Listo: $($files.Count) imagenes en img/"
