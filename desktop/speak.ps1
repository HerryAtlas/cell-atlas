$ErrorActionPreference = 'Stop'
$speaker = New-Object -ComObject SAPI.SpVoice
$token = New-Object -ComObject SAPI.SpObjectToken
$voice = Get-ChildItem 'HKLM:\SOFTWARE\Microsoft\Speech_OneCore\Voices\Tokens' | Where-Object { $_.PSChildName -match 'zhCN' } | Select-Object -First 1
if ($voice) { $token.SetId($voice.Name); $speaker.Voice = $token }
$output = New-Object -ComObject SAPI.SpFileStream
$output.Format.Type = 18
$output.Open($args[0], 3)
try {
  $speaker.AudioOutputStream = $output
  [Console]::InputEncoding = [Text.Encoding]::UTF8
  $null = $speaker.Speak([Console]::In.ReadToEnd(), 16)
} finally { $output.Close() }
