$ErrorActionPreference = 'Stop'
Push-Location $PSScriptRoot
try {
    py -3 -m venv .venv
    if ($LASTEXITCODE) { throw 'Python environment creation failed' }
    & .\.venv\Scripts\python.exe -m pip install 'vosk==0.3.45'
    if ($LASTEXITCODE) { throw 'Speech recognizer installation failed' }
    if (!(Test-Path 'vosk-model-small-cn-0.22\am\final.mdl')) {
        Invoke-WebRequest -UseBasicParsing -Uri 'https://alphacephei.com/vosk/models/vosk-model-small-cn-0.22.zip' -OutFile model.zip
        if ((Get-FileHash model.zip).Hash -ne '3AF8B0E7E0F835AE9D414CE5DF580237A3CFB08D586C9FBBB0F7FF29AD5B14BA') { throw 'Model checksum mismatch' }
        Expand-Archive model.zip -DestinationPath . -Force
    }
    & .\.venv\Scripts\python.exe -m pip install --only-binary=:all: 'sherpa-onnx==1.13.8' numpy 'pypinyin==0.55.0'
    if ($LASTEXITCODE) { throw 'SenseVoice runtime installation failed' }
    $asrDir = Join-Path $env:LOCALAPPDATA 'CellAtlasVoiceModels/sensevoice-2024-07-17'
    New-Item -ItemType Directory -Path $asrDir -Force | Out-Null
    $source = 'https://huggingface.co/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17/resolve/2365baeacb507f821a0c8120fcee3d484dba7a07'
    $files = @{
        'model.int8.onnx' = 'C71F0CE00BEC95B07744E116345E33D8CBBE08CEF896382CF907BF4B51A2CD51'
        'tokens.txt' = 'F449EB28DC567533D7FA59BE34E2ABCA8784F771850C78A47FB731A31429A1DC'
        'LICENSE' = '221C6DF10B0931A5629ADAD671EA48FB7747E034C414B6D2BFA275BC3DD4EA17'
    }
    foreach ($name in $files.Keys) {
        $file = Join-Path $asrDir $name
        if ((Test-Path -LiteralPath $file) -and (Get-FileHash -LiteralPath $file).Hash -eq $files[$name]) { continue }
        $part = "$file.$PID.part"
        Invoke-WebRequest -UseBasicParsing -Uri "$source/$name" -OutFile $part
        if ((Get-FileHash -LiteralPath $part).Hash -ne $files[$name]) { throw "Checksum mismatch for $name" }
        Move-Item -LiteralPath $part -Destination $file -Force
    }
} finally { Pop-Location }
