$log = 'C:\Users\ajdin\OneDrive\Documents\neuro\.freebuff\preview-a692d26e-444b-4727-b87d-5e6e3b2eed8a.log'
$logErr = 'C:\Users\ajdin\OneDrive\Documents\neuro\.freebuff\preview-a692d26e-444b-4727-b87d-5e6e3b2eed8a.log.err'
$node = 'C:\Program Files\nodejs\node.exe'
$vite = 'C:\Users\ajdin\OneDrive\Documents\neuro\node_modules\vite\bin\vite.js'
$workdir = 'C:\Users\ajdin\OneDrive\Documents\neuro'

$proc = Start-Process -FilePath $node -ArgumentList $vite,'--port','3000' -WorkingDirectory $workdir -RedirectStandardOutput $log -RedirectStandardError $logErr -WindowStyle Hidden -PassThru
Write-Output $proc.Id
