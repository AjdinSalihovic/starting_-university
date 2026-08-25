$proc = Start-Process -FilePath 'C:\Users\ajdin\OneDrive\Documents\neuro\.freebuff\start-vite.bat' -WindowStyle Hidden -PassThru
Write-Host $proc.Id
